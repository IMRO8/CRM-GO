<script setup lang="ts">
import {onMounted,ref} from 'vue'
import type {DocField} from '@/types'
import {api} from '@/services/api'
import {usePlatformStore} from '@/stores/platform'
import TableField from './TableField.vue'
const props=defineProps<{field:DocField;modelValue:any;disabled?:boolean}>(),emit=defineEmits<{(e:'update:modelValue',v:any):void}>(),linkItems=ref<{title:string,value:string}[]>([]),loading=ref(false),platform=usePlatformStore()
onMounted(async()=>{if(props.field.type==='Link'&&typeof props.field.options==='string'){loading.value=true;try{const linked=await platform.getDoctype(props.field.options);const rows=(await api.get(`/documents/${encodeURIComponent(props.field.options)}`,{params:{limit:100}})).data.data;const key=linked.title_field||linked.list_fields[0];linkItems.value=rows.map((d:any)=>({title:String(d.data[key]||d.name),value:d.name}))}catch{}finally{loading.value=false}}})
const set=(v:any)=>emit('update:modelValue',v)
</script>
<template>
  <div v-if="!field.hidden" :class="{'field-wide':field.type==='Text'||field.type==='Table'}">
    <TableField v-if="field.type==='Table'" :model-value="modelValue||[]" :options="field.options" :disabled="disabled||field.read_only" @update:model-value="set"/>
    <v-textarea v-else-if="field.type==='Text'" :model-value="modelValue" :label="field.label" :hint="field.description" persistent-hint rows="3" :required="field.required" :disabled="disabled" :readonly="field.read_only" @update:model-value="set"/>
    <v-select v-else-if="field.type==='Select'" :model-value="modelValue" :items="Array.isArray(field.options)?field.options:String(field.options||'').split('\n').filter(Boolean)" :label="field.label" :required="field.required" :disabled="disabled" :readonly="field.read_only" clearable @update:model-value="set"/>
    <v-autocomplete v-else-if="field.type==='Link'" :model-value="modelValue" :items="linkItems" :loading="loading" :label="field.label" :required="field.required" :disabled="disabled" :readonly="field.read_only" clearable @update:model-value="set"/>
    <v-switch v-else-if="field.type==='Check'" :model-value="Boolean(modelValue)" :label="field.label" color="primary" inset hide-details :disabled="disabled||field.read_only" @update:model-value="set"/>
    <v-text-field v-else :model-value="modelValue" :type="field.type==='Date'?'date':field.type==='Datetime'?'datetime-local':['Currency','Float','Int'].includes(field.type)?'number':'text'" :prefix="field.type==='Currency'?'₹':undefined" :step="field.type==='Currency'?'0.01':field.type==='Float'?'any':undefined" :label="field.label" :hint="field.description" persistent-hint :required="field.required" :disabled="disabled" :readonly="field.read_only" @update:model-value="set"/>
  </div>
</template>
<style scoped>.field-wide{grid-column:1/-1}</style>
