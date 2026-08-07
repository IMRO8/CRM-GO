<script setup lang="ts">
defineProps<{ status: string; docstatus?: number }>()
</script>
<template><v-chip size="small" variant="tonal" :color="docstatus===2?'error':docstatus===1?'success':status==='Draft'?'warning':'info'"><v-icon start size="12">{{docstatus===2?'mdi-cancel':docstatus===1?'mdi-check-circle':'mdi-circle-outline'}}</v-icon>{{status}}</v-chip></template>
