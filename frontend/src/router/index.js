import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import AppShell from '@/layouts/AppShell.vue';
const router = createRouter({ history: createWebHistory(), routes: [
        { path: '/login', name: 'login', component: () => import('@/views/LoginView.vue'), meta: { public: true } },
        { path: '/', component: AppShell, children: [
                { path: '', name: 'dashboard', component: () => import('@/views/DashboardView.vue') },
                { path: 'module/:module', name: 'module', component: () => import('@/views/WorkspaceView.vue') },
                { path: 'list/:doctype', name: 'list', component: () => import('@/views/DocumentListView.vue') },
                { path: 'document/:doctype/:id', name: 'document', component: () => import('@/views/DocumentFormView.vue') },
                { path: 'build/doctype', name: 'builder', component: () => import('@/views/DocTypeBuilderView.vue') },
                { path: 'reports/:report', name: 'report', component: () => import('@/views/ReportsView.vue') },
                { path: 'audit', name: 'audit', component: () => import('@/views/AuditView.vue') },
                { path: 'settings/roles', name: 'roles', component: () => import('@/views/RolesView.vue') },
                { path: 'settings/users', name: 'users', component: () => import('@/views/UsersView.vue') }
            ] }
    ] });
router.beforeEach((to) => { const auth = useAuthStore(); if (!to.meta.public && !auth.isAuthenticated)
    return { name: 'login', query: { next: to.fullPath } }; if (to.name === 'login' && auth.isAuthenticated)
    return { name: 'dashboard' }; });
export default router;
