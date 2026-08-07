<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { api, messageFrom } from '@/services/api'
import { usePlatformStore } from '@/stores/platform'
import type { DocField, FieldType } from '@/types'

const route=useRoute(),router=useRouter(),platform=usePlatformStore()
const step=ref(1),saving=ref(false),error=ref(''),name=ref(''),label=ref('')
const moduleName=ref(String(route.query.module||'Setup')),icon=ref('mdi-file-document-outline')
const autoname=ref('DOC-.YYYY.-.#####'),titleField=ref(''),workflowMode=ref<'none'|'submit'|'approval'>('none')
const fields=ref<DocField[]>([{name:'title',label:'Title',type:'Data',required:true}]),listFields=ref<string[]>(['title'])
const permissionRows=ref([{role:'System Manager',actions:['*']},{role:'Administrator',actions:['*']}])
const roleOptions=['Administrator','System Manager','Accounts Manager','Sales Manager','Purchase Manager','Stock Manager','HR Manager','Manufacturing Manager','Projects Manager','Support Manager','All']
const actionOptions=['*','read','create','write','delete','submit','cancel']
const types:FieldType[]=['Data','Text','Select','Link','Date','Datetime','Currency','Float','Int','Check','Table']
const fieldOptions=computed(()=>fields.value.map(f=>({title:f.label,value:f.name})))
const submittable=computed(()=>workflowMode.value!=='none')
const permissionsDefinition=computed(()=>Object.fromEntries(permissionRows.value.filter(x=>x.role).map(x=>[x.role,x.actions])))
const workflowDefinition=computed(()=>workflowMode.value==='none'?{}:workflowMode.value==='submit'
  ?{states:['Draft','Submitted','Cancelled'],transitions:[{action:'Submit',from:'Draft',to:'Submitted'},{action:'Cancel',from:'Submitted',to:'Cancelled'}]}
  :{states:['Draft','Pending Approval','Submitted','Rejected','Cancelled'],transitions:[{action:'Send for Approval',from:'Draft',to:'Pending Approval'},{action:'Approve',from:'Pending Approval',to:'Submitted',roles:['System Manager']},{action:'Reject',from:'Pending Approval',to:'Rejected',roles:['System Manager']},{action:'Revise',from:'Rejected',to:'Draft'},{action:'Cancel',from:'Submitted',to:'Cancelled',roles:['System Manager']}]})

function slugLabel(v:string){if(!name.value||name.value===label.value)name.value=v;label.value=v}
function addField(){fields.value.push({name:`field_${fields.value.length+1}`,label:'New field',type:'Data'})}
function remove(i:number){const key=fields.value[i].name;fields.value.splice(i,1);listFields.value=listFields.value.filter(x=>x!==key)}
function addPermission(){permissionRows.value.push({role:'',actions:['read']})}
async function create(){saving.value=true;error.value='';try{await api.post('/doctypes',{name:name.value,label:label.value,module:moduleName.value,icon:icon.value,autoname:autoname.value,title_field:titleField.value||null,fields:fields.value,list_fields:listFields.value,search_fields:listFields.value,permissions:permissionsDefinition.value,workflow:workflowDefinition.value,is_submittable:submittable.value,track_changes:true,system:false});await platform.load(true);router.push({name:'list',params:{doctype:name.value}})}catch(e){error.value=messageFrom(e)}finally{saving.value=false}}
</script>

<template>
  <div class="page-container builder-page">
    <div class="builder-head"><div><p class="eyebrow">PLATFORM BUILDER</p><h1 class="page-title">Create a document type</h1><p class="page-subtitle">Generate storage, APIs, list and form views, search, permissions and audit history.</p></div><v-btn variant="text" prepend-icon="mdi-close" :to="{name:'dashboard'}">Close</v-btn></div>
    <v-alert v-if="error" type="error" variant="tonal" class="mt-4">{{error}}</v-alert>
    <div class="builder-layout mt-5">
      <v-card class="surface-card pa-6">
        <v-stepper v-model="step" flat :items="['Identity','Fields','Behaviour','Review']">
          <template #item.1><div class="step-content"><h2>Identity</h2><p>Name the business object and choose where it belongs.</p><div class="two-col mt-5"><v-text-field v-model="label" label="Label" placeholder="Service Contract" @update:model-value="slugLabel"/><v-text-field v-model="name" label="Internal name" hint="Used by the API and metadata engine" persistent-hint/><v-select v-model="moduleName" label="Application" :items="platform.modules" item-title="label" item-value="name"/><v-text-field v-model="icon" label="Material Design icon"/><v-text-field v-model="autoname" label="Naming pattern" hint="Example: CONTRACT-.YYYY.-.#####" persistent-hint/><v-select v-model="titleField" label="Title field" :items="fieldOptions" clearable/></div></div></template>
          <template #item.2><div class="step-content"><div class="d-flex justify-space-between align-center"><div><h2>Fields</h2><p>Define the data captured by each document.</p></div><v-btn color="primary" variant="tonal" prepend-icon="mdi-plus" @click="addField">Add field</v-btn></div><div class="field-builder mt-5"><div v-for="(field,i) in fields" :key="i" class="field-row"><v-text-field v-model="field.label" label="Label" hide-details @update:model-value="field.name=String($event).toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'')"/><v-text-field v-model="field.name" label="Field name" hide-details/><v-select v-model="field.type" :items="types" label="Type" hide-details/><v-text-field v-if="['Select','Link','Table'].includes(field.type)" v-model="field.options as any" label="Options / linked type" hide-details/><div class="field-flags"><v-checkbox v-model="field.required" label="Required" hide-details density="compact"/><v-checkbox v-model="field.read_only" label="Read only" hide-details density="compact"/></div><v-btn icon="mdi-delete-outline" color="error" variant="text" @click="remove(i)"/></div></div></div></template>
          <template #item.3><div class="step-content"><h2>Behaviour</h2><p>Choose how records move through the platform and who can act on them.</p><v-select v-model="workflowMode" class="mt-5" label="Workflow" :items="[{title:'Standard record (editable)',value:'none'},{title:'Submit and cancel',value:'submit'},{title:'Approval workflow',value:'approval'}]"/><v-select v-model="listFields" label="Fields shown in list view" :items="fieldOptions" multiple chips closable-chips/><div class="d-flex justify-space-between align-center mt-5 mb-2"><b class="text-body-2">Role permissions</b><v-btn size="small" variant="tonal" prepend-icon="mdi-plus" @click="addPermission">Add role</v-btn></div><div v-for="(row,i) in permissionRows" :key="i" class="permission-row"><v-select v-model="row.role" :items="roleOptions" label="Role" hide-details/><v-select v-model="row.actions" :items="actionOptions" label="Allowed actions" multiple chips hide-details/><v-btn v-if="i>1" icon="mdi-delete-outline" variant="text" color="error" @click="permissionRows.splice(i,1)"/></div><v-alert type="info" variant="tonal" density="compact" class="mt-4">Workflow transitions are enforced by the API. Approval actions can be limited to named roles.</v-alert></div></template>
          <template #item.4><div class="step-content"><h2>Review</h2><p>Confirm the generated capability before creating it.</p><v-card variant="tonal" color="primary" class="pa-5 mt-5 review-card"><v-avatar color="primary" rounded="lg"><v-icon>{{icon}}</v-icon></v-avatar><div><h3>{{label||'Untitled document type'}}</h3><p>{{moduleName}} · {{fields.length}} fields · {{workflowMode}} workflow</p></div></v-card><div class="generated-grid"><div v-for="x in [['mdi-database-outline','Isolated storage'],['mdi-api','REST API'],['mdi-form-select','Generated forms'],['mdi-text-search','Global search'],['mdi-shield-account-outline','Permissions'],['mdi-history','Audit history']]" :key="x[1]"><v-icon color="primary">{{x[0]}}</v-icon><span>{{x[1]}}</span></div></div><v-btn block color="primary" size="large" :loading="saving" :disabled="!name||!label||!fields.length" @click="create">Create document type</v-btn></div></template>
        </v-stepper>
      </v-card>
      <aside><v-card class="surface-card pa-5"><h2 class="section-title">Live definition</h2><pre>{{JSON.stringify({name,label,module:moduleName,autoname,title_field:titleField,fields,list_fields:listFields,permissions:permissionsDefinition,workflow:workflowDefinition,is_submittable:submittable},null,2)}}</pre></v-card></aside>
    </div>
  </div>
</template>

<style scoped>
.builder-page{max-width:1500px}.builder-head{display:flex;justify-content:space-between;align-items:start}.eyebrow{font-size:.62rem;letter-spacing:.14em;color:#087f70;font-weight:750;margin-bottom:6px}.builder-layout{display:grid;grid-template-columns:minmax(0,1fr) 370px;gap:16px;align-items:start}.step-content{padding:12px 4px 20px;min-height:430px}.step-content h2{font-size:1.15rem}.step-content p{font-size:.75rem;color:#71817e;margin-top:5px}.two-col{display:grid;grid-template-columns:1fr 1fr;gap:15px}.field-builder{display:flex;flex-direction:column;gap:9px}.field-row{display:grid;grid-template-columns:1fr 1fr 140px 1fr 160px 40px;gap:8px;align-items:center;border:1px solid #e4ebe8;border-radius:11px;padding:10px}.field-flags{display:flex;gap:3px}.permission-row{display:grid;grid-template-columns:220px 1fr 40px;gap:9px;margin-bottom:9px}.review-card{display:flex;gap:14px;align-items:center}.review-card h3{font-size:.95rem}.generated-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:24px 0}.generated-grid>div{border:1px solid #e4ebe8;border-radius:10px;padding:12px;display:flex;align-items:center;gap:8px;font-size:.7rem}aside pre{margin-top:14px;background:#102a26;color:#cbe4df;padding:15px;border-radius:10px;overflow:auto;font:10px/1.6 monospace;max-height:620px}@media(max-width:1150px){.builder-layout{grid-template-columns:1fr}.field-row{grid-template-columns:1fr 1fr 130px}.field-flags{grid-column:1/3}}@media(max-width:650px){.two-col,.generated-grid{grid-template-columns:1fr}.field-row,.permission-row{grid-template-columns:1fr}.field-flags{grid-column:auto}.builder-head{display:block}}
</style>
