<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { api, messageFrom } from '@/services/api'
const rows = ref<any[]>([])
const loading = ref(true)
const error = ref('')
onMounted(async () => {
  try { rows.value = (await api.get('/audit')).data.data }
  catch (e) { error.value = messageFrom(e) }
  finally { loading.value = false }
})
</script>
<template><div class="page-container"><p class="eyebrow">SECURITY & COMPLIANCE</p><h1 class="page-title">Audit log</h1><p class="page-subtitle">Immutable history of document and configuration changes on this site.</p><v-alert v-if="error" type="error" variant="tonal" class="mt-4">{{error}}</v-alert><v-card class="surface-card mt-5"><v-skeleton-loader v-if="loading" type="table"/><v-table v-else><thead><tr><th>TIME</th><th>ACTOR</th><th>ACTION</th><th>DOCUMENT TYPE</th><th>DOCUMENT</th></tr></thead><tbody><tr v-for="row in rows" :key="row.id"><td>{{new Date(row.created_at).toLocaleString()}}</td><td>{{row.actor}}</td><td><v-chip size="x-small" variant="tonal" color="primary">{{row.action}}</v-chip></td><td>{{row.doctype||'System'}}</td><td class="doc-link">{{row.document_name||'—'}}</td></tr><tr v-if="!rows.length"><td colspan="5"><v-empty-state icon="mdi-history" title="No audit events"/></td></tr></tbody></v-table></v-card></div></template><style scoped>.eyebrow{font-size:.62rem;letter-spacing:.14em;color:#087f70;font-weight:750;margin-bottom:6px}</style>
