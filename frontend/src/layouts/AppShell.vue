<script setup lang="ts">
import { computed,onMounted,ref } from 'vue'
import { useDisplay } from 'vuetify'
import { useAuthStore } from '@/stores/auth'
import { usePlatformStore } from '@/stores/platform'
import GlobalSearch from '@/components/GlobalSearch.vue'

const auth=useAuthStore(),platform=usePlatformStore(),display=useDisplay()
const drawer=ref(!display.mobile.value),searchOpen=ref(false)
const initials=computed(()=>auth.user?.full_name.split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase()||'NA')
onMounted(async()=>{await Promise.all([auth.load(),platform.load()]);window.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();searchOpen.value=true}})})
</script>

<template>
  <v-navigation-drawer v-model="drawer" :permanent="!display.mobile.value" width="250" color="white" class="nav-drawer">
    <div class="brand"><span class="brand-mark">n</span><b>nextERP</b></div>
    <v-list-item class="mx-3 mb-3 site-card" rounded="lg"><template #prepend><v-avatar color="#e0f2ee" size="36"><span class="text-primary text-caption font-weight-bold">{{ auth.site.slice(0,2).toUpperCase() }}</span></v-avatar></template><v-list-item-title class="text-body-2 font-weight-bold">{{ auth.site }}</v-list-item-title><v-list-item-subtitle class="text-caption">isolated site</v-list-item-subtitle></v-list-item>
    <v-list density="compact" nav class="px-2">
      <v-list-item title="Home" prepend-icon="mdi-home-outline" :to="{name:'dashboard'}" exact/>
      <v-list-item v-for="mod in platform.modules" :key="mod.name" :title="mod.label" :prepend-icon="mod.icon" :to="{name:'module',params:{module:mod.name}}"/>
      <v-divider class="my-2"/>
      <v-list-group value="reports"><template #activator="{props}"><v-list-item v-bind="props" title="Reports" prepend-icon="mdi-chart-box-outline"/></template><v-list-item title="General Ledger" :to="{name:'report',params:{report:'general-ledger'}}"/><v-list-item title="Stock Balance" :to="{name:'report',params:{report:'stock-balance'}}"/></v-list-group>
      <v-list-group value="build"><template #activator="{props}"><v-list-item v-bind="props" title="Build" prepend-icon="mdi-hammer-wrench"/></template><v-list-item title="Document Types" :to="{name:'builder'}"/><v-list-item title="Users" :to="{name:'users'}"/><v-list-item title="Roles" :to="{name:'roles'}"/><v-list-item title="Audit log" :to="{name:'audit'}"/></v-list-group>
    </v-list>
    <template #append><div class="system-state"><span/>All systems operational</div></template>
  </v-navigation-drawer>
  <v-app-bar flat height="68" color="white" class="app-bar"><v-app-bar-nav-icon v-if="display.mobile.value" @click="drawer=!drawer"/><button class="search-trigger" @click="searchOpen=true"><v-icon size="17">mdi-magnify</v-icon><span>Search anything…</span><kbd>⌘ K</kbd></button><v-spacer/><v-btn icon variant="text" aria-label="Notifications"><v-badge color="error" dot><v-icon>mdi-bell-outline</v-icon></v-badge></v-btn><v-menu><template #activator="{props}"><v-btn v-bind="props" class="profile-button" variant="text"><v-avatar color="secondary" size="34" class="mr-2"><span class="text-caption">{{ initials }}</span></v-avatar><span class="profile-copy"><b>{{ auth.user?.full_name }}</b><small>{{ auth.user?.roles?.[0] }}</small></span><v-icon size="16" class="ml-2">mdi-chevron-down</v-icon></v-btn></template><v-list density="compact"><v-list-item prepend-icon="mdi-account-outline" title="My profile"/><v-list-item prepend-icon="mdi-logout" title="Sign out" @click="auth.logout"/></v-list></v-menu></v-app-bar>
  <v-main><router-view v-slot="{Component}"><transition name="fade" mode="out-in"><component :is="Component"/></transition></router-view></v-main>
  <GlobalSearch v-model="searchOpen"/>
</template>

<style scoped>
.nav-drawer{border-right:1px solid #e4ebe8!important}.brand{height:70px;display:flex;align-items:center;gap:10px;padding:0 24px;font-size:20px;letter-spacing:-.04em}.brand-mark{width:29px;height:29px;border-radius:8px;display:grid;place-items:center;background:#087f70;color:white;font-size:21px}.site-card{border:1px solid #e4ebe8}.system-state{padding:18px 20px;font-size:10px;color:#71817e;display:flex;gap:9px;align-items:center}.system-state span{width:7px;height:7px;border-radius:50%;background:#22aa7d;box-shadow:0 0 0 3px #dff3eb}.app-bar{border-bottom:1px solid #e4ebe8!important}.search-trigger{margin-left:24px;width:min(440px,45vw);height:38px;border:1px solid #e2e9e6;background:#f4f7f6;border-radius:9px;color:#71817e;display:flex;align-items:center;gap:9px;padding:0 12px;font:inherit;font-size:.78rem}.search-trigger span{flex:1;text-align:left}.search-trigger kbd{font-size:10px;background:white;border:1px solid #d8e0dd;padding:2px 5px;border-radius:5px}.profile-copy{display:flex;flex-direction:column;text-align:left;text-transform:none}.profile-copy b{font-size:.74rem}.profile-copy small{font-size:.62rem;color:#71817e;margin-top:2px}@media(max-width:700px){.search-trigger{margin-left:0;width:42px}.search-trigger span,.search-trigger kbd,.profile-copy{display:none}.profile-button{min-width:44px!important;padding:0!important}}
</style>
