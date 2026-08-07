<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { api, messageFrom } from '@/services/api'
const roles = ref<any[]>([])
const error = ref('')
onMounted(async () => {
  try { roles.value = (await api.get('/users/roles')).data.data }
  catch (e) { error.value = messageFrom(e) }
})
</script>
<template><div class="page-container"><p class="eyebrow">ACCESS CONTROL</p><h1 class="page-title">Roles and permissions</h1><p class="page-subtitle">Roles are assigned per isolated site. Document-level actions are evaluated by the Go API.</p><v-alert v-if="error" type="error" variant="tonal" class="mt-4">{{error}}</v-alert><div class="role-grid mt-5"><v-card v-for="role in roles" :key="role.role" class="surface-card pa-5"><v-avatar color="primary" variant="tonal" rounded="lg"><v-icon>mdi-shield-account-outline</v-icon></v-avatar><h2>{{role.role}}</h2><p>{{role.users}} user{{role.users===1?'':'s'}} assigned</p><v-btn size="small" variant="tonal" color="primary" disabled>Edit permissions</v-btn></v-card></div><v-alert type="info" variant="tonal" class="mt-5">The v1 API enforces role actions declared on every document type. A visual permission-matrix editor is scaffolded as a follow-up capability.</v-alert></div></template><style scoped>.eyebrow{font-size:.62rem;letter-spacing:.14em;color:#087f70;font-weight:750;margin-bottom:6px}.role-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}.role-grid h2{font-size:.85rem;margin:14px 0 5px}.role-grid p{font-size:.68rem;color:#71817e;margin-bottom:15px}@media(max-width:1000px){.role-grid{grid-template-columns:repeat(2,1fr)}}@media(max-width:550px){.role-grid{grid-template-columns:1fr}}</style>
