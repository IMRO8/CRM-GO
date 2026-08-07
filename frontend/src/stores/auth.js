import { defineStore } from 'pinia';
import { api } from '@/services/api';
export const useAuthStore = defineStore('auth', {
    state: () => ({ user: null, site: localStorage.getItem('nexterp_site') || 'demo', loading: false }),
    getters: { isAuthenticated: () => Boolean(localStorage.getItem('nexterp_token')) },
    actions: {
        async login(email, password, site) {
            this.loading = true;
            try {
                const normalizedSite = site.trim().toLowerCase();
                const normalizedEmail = email.trim().toLowerCase();
                localStorage.setItem('nexterp_site', normalizedSite);
                this.site = normalizedSite;
                const { data } = await api.post('/auth/login', { email: normalizedEmail, password });
                localStorage.setItem('nexterp_token', data.data.access_token);
                this.user = data.data.user;
                return true;
            }
            finally {
                this.loading = false;
            }
        },
        async load() { if (!this.isAuthenticated)
            return; try {
            const { data } = await api.get('/auth/me');
            this.user = { id: data.data.sub, email: data.data.email, full_name: data.data.name, roles: data.data.roles };
        }
        catch {
            this.logout();
        } },
        logout() { localStorage.removeItem('nexterp_token'); this.user = null; location.assign('/login'); }
    }
});
