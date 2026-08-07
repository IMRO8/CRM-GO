<script setup lang="ts">
import { computed,onMounted,reactive,ref,watch } from 'vue'
import { useRoute,useRouter } from 'vue-router'
import { api,messageFrom } from '@/services/api'
import { usePlatformStore } from '@/stores/platform'
import { useAuthStore } from '@/stores/auth'
import type { DocType,ERPDocument,TimelineItem } from '@/types'
import FieldRenderer from '@/components/FieldRenderer.vue'
import StatusChip from '@/components/StatusChip.vue'

const route=useRoute(),router=useRouter(),platform=usePlatformStore(),auth=useAuthStore()
const meta=ref<DocType>(),doc=ref<ERPDocument>(),formData=reactive<Record<string,any>>({}),timeline=ref<TimelineItem[]>([])
const loading=ref(true),saving=ref(false),error=ref(''),success=ref(''),comment=ref('')
const doctype=computed(()=>String(route.params.doctype)),id=computed(()=>String(route.params.id)),isNew=computed(()=>id.value==='new')
const editable=computed(()=>isNew.value||doc.value?.docstatus===0)
const availableActions=computed(()=>{
  const transitions=((meta.value?.workflow as any)?.transitions||[]) as Array<{action:string;from:string;to:string;roles?:string[]}>
  return transitions.filter(t=>t.from===doc.value?.workflow_state&&(!t.roles?.length||t.roles.some(r=>auth.user?.roles.includes(r))))
})

async function load(){loading.value=true;error.value='';try{meta.value=await platform.getDoctype(doctype.value);Object.keys(formData).forEach(k=>delete formData[k]);if(isNew.value){for(const f of meta.value.fields){if(f.default!==undefined)formData[f.name]=f.default;else if(f.type==='Table')formData[f.name]=[]}doc.value=undefined;timeline.value=[]}else{doc.value=(await api.get(`/documents/${encodeURIComponent(doctype.value)}/${id.value}`)).data.data;Object.assign(formData,doc.value!.data);timeline.value=(await api.get(`/documents/${encodeURIComponent(doctype.value)}/${id.value}/timeline`)).data.data}}catch(e){error.value=messageFrom(e)}finally{loading.value=false}}
onMounted(load);watch(()=>route.fullPath,load)
async function save(){saving.value=true;error.value='';try{if(isNew.value){const res=await api.post(`/documents/${encodeURIComponent(doctype.value)}`,formData);success.value='Document created';await router.replace({name:'document',params:{doctype:doctype.value,id:res.data.data.id}})}else{doc.value=(await api.put(`/documents/${encodeURIComponent(doctype.value)}/${id.value}?version=${doc.value?.version}`,formData)).data.data;success.value='Changes saved';await load()}}catch(e){error.value=messageFrom(e)}finally{saving.value=false}}
async function workflow(action:string){saving.value=true;error.value='';try{doc.value=(await api.post(`/documents/${encodeURIComponent(doctype.value)}/${id.value}/actions/${encodeURIComponent(action)}`)).data.data;success.value=`${action} completed`;await load()}catch(e){error.value=messageFrom(e)}finally{saving.value=false}}
async function remove(){if(!confirm(`Delete ${doc.value?.name}? This cannot be undone.`))return;try{await api.delete(`/documents/${encodeURIComponent(doctype.value)}/${id.value}`);await router.push({name:'list',params:{doctype:doctype.value}})}catch(e){error.value=messageFrom(e)}}
async function addComment(){if(!comment.value.trim())return;try{await api.post(`/documents/${encodeURIComponent(doctype.value)}/${id.value}/comments`,{content:comment.value});comment.value='';await load()}catch(e){error.value=messageFrom(e)}}
function setValue(name:string,value:any){formData[name]=value}
</script>

<template>
  <div class="page-container form-page">
    <v-skeleton-loader v-if="loading" type="article,article"/>
    <template v-else>
      <div class="form-head">
        <div class="d-flex align-center ga-3"><v-btn icon="mdi-arrow-left" variant="text" :to="{name:'list',params:{doctype}}"/><div><p class="eyebrow">{{meta?.module}} / {{meta?.label}}</p><h1 class="page-title">{{isNew?`New ${meta?.label}`:doc?.name}}</h1><p v-if="doc" class="page-subtitle">Created {{new Date(doc.created_at).toLocaleString()}} · Version {{doc.version}}</p></div></div>
        <div class="form-actions"><StatusChip v-if="doc" :status="doc.workflow_state" :docstatus="doc.docstatus"/><v-btn v-if="doc?.docstatus===0" variant="text" color="error" icon="mdi-delete-outline" @click="remove"/><v-btn v-if="editable" variant="outlined" prepend-icon="mdi-content-save-outline" :loading="saving" @click="save">Save</v-btn><v-btn v-for="action in availableActions" :key="action.action" :color="action.to==='Cancelled'||action.to==='Rejected'?'error':'primary'" :variant="action.to==='Cancelled'||action.to==='Rejected'?'tonal':'flat'" prepend-icon="mdi-source-branch" :loading="saving" @click="workflow(action.action)">{{action.action}}</v-btn></div>
      </div>
      <v-alert v-if="error" type="error" variant="tonal" class="mt-4">{{error}}</v-alert>
      <v-snackbar :model-value="!!success" color="secondary" timeout="2500" @update:model-value="v=>{if(!v)success=''}">{{success}}</v-snackbar>
      <div class="form-layout mt-5">
        <v-card class="surface-card pa-6"><div class="form-section-head"><div><h2 class="section-title">Document details</h2><p class="page-subtitle">Fields are generated from the {{meta?.name}} definition.</p></div><v-chip size="small" variant="tonal" color="info">{{meta?.fields.length}} fields</v-chip></div><v-form @submit.prevent="save"><div class="field-grid mt-6"><div v-for="field in meta?.fields" :key="field.name" :class="{'field-wide':field.type==='Table'}"><label v-if="field.type==='Table'" class="table-label">{{field.label}} <span v-if="field.required">*</span></label><FieldRenderer :field="field" :model-value="formData[field.name]" :disabled="!editable" @update:model-value="setValue(field.name,$event)"/></div></div></v-form></v-card>
        <aside><v-card class="surface-card pa-5"><h2 class="section-title">Activity</h2><div v-if="!isNew" class="comment-box"><v-textarea v-model="comment" rows="2" hide-details placeholder="Add a comment…"/><v-btn size="small" color="primary" variant="tonal" :disabled="!comment.trim()" @click="addComment">Comment</v-btn></div><v-timeline v-if="timeline.length" side="end" density="compact" truncate-line="both" class="timeline"><v-timeline-item v-for="item in timeline" :key="item.created_at+item.action" size="x-small" :dot-color="item.kind==='comment'?'info':'primary'"><b>{{item.action}}</b><p v-if="item.metadata?.content">{{item.metadata.content}}</p><small>{{item.actor}} · {{new Date(item.created_at).toLocaleString()}}</small></v-timeline-item></v-timeline><v-empty-state v-else icon="mdi-history" title="No activity yet" text="Changes and comments appear here." size="small"/></v-card><v-card class="surface-card pa-5 mt-4"><h2 class="section-title">System information</h2><dl class="system-info"><div><dt>Document type</dt><dd>{{meta?.name}}</dd></div><div><dt>Lifecycle</dt><dd>{{meta?.is_submittable?'Workflow':'Standard'}}</dd></div><div><dt>Audit trail</dt><dd>{{meta?.track_changes?'Enabled':'Disabled'}}</dd></div><div><dt>Naming rule</dt><dd>{{meta?.autoname}}</dd></div></dl></v-card></aside>
      </div>
    </template>
  </div>
</template>

<style scoped>
.form-page{max-width:1500px}.form-head,.form-actions,.form-section-head{display:flex;align-items:center;justify-content:space-between;gap:12px}.form-actions{flex-wrap:wrap}.eyebrow{font-size:.62rem;letter-spacing:.1em;color:#087f70;font-weight:700;margin-bottom:4px}.form-layout{display:grid;grid-template-columns:minmax(0,1fr) 330px;gap:16px;align-items:start}.field-grid{display:grid;grid-template-columns:1fr 1fr;gap:15px}.field-wide{grid-column:1/-1}.table-label{display:block;font-size:.75rem;font-weight:650;margin-bottom:7px;color:#52615e}.table-label span{color:#d84f47}.comment-box{display:flex;flex-direction:column;align-items:end;gap:8px;margin:17px 0}.timeline :deep(.v-timeline-item__body){font-size:.7rem;padding-bottom:14px}.timeline p{margin:3px 0;color:#52615e}.timeline small{font-size:.58rem;color:#82908d}.system-info{margin-top:14px}.system-info>div{display:flex;justify-content:space-between;border-top:1px solid #edf1ef;padding:10px 0;font-size:.68rem}.system-info dt{color:#71817e}.system-info dd{font-weight:600;text-align:right}@media(max-width:1000px){.form-layout{grid-template-columns:1fr}}@media(max-width:650px){.form-head{align-items:flex-start;flex-direction:column}.field-grid{grid-template-columns:1fr}.form-actions{width:100%}}
</style>
