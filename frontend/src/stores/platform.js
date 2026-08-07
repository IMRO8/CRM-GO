import { defineStore } from 'pinia';
import { api } from '@/services/api';
export const usePlatformStore = defineStore('platform', {
    state: () => ({ modules: [], doctypes: [], loaded: false }),
    getters: { byModule: (s) => (module) => s.doctypes.filter(d => d.module === module), byName: (s) => (name) => s.doctypes.find(d => d.name === name) },
    actions: { async load(force = false) { if (this.loaded && !force)
            return; const [m, d] = await Promise.all([api.get('/modules'), api.get('/doctypes')]); this.modules = m.data.data; this.doctypes = d.data.data; this.loaded = true; }, async getDoctype(name) { const cached = this.byName(name); if (cached)
            return cached; const { data } = await api.get(`/doctypes/${encodeURIComponent(name)}`); this.doctypes.push(data.data); return data.data; } }
});
