import axios from 'axios';
export const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api/v1', timeout: 20000 });
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('nexterp_token');
    const site = localStorage.getItem('nexterp_site') || 'demo';
    if (token)
        config.headers.Authorization = `Bearer ${token}`;
    config.headers['X-NEXTERP-SITE'] = site;
    return config;
});
api.interceptors.response.use(r => r, (error) => {
    if (error.response?.status === 401 && !location.pathname.startsWith('/login')) {
        localStorage.removeItem('nexterp_token');
        location.assign('/login');
    }
    return Promise.reject(error);
});
export function messageFrom(error) {
    const failure = error;
    const status = failure?.response?.status;
    if (!failure?.response)
        return 'Cannot reach the nextERP API. Check that the api container is healthy.';
    if ([502, 503, 504].includes(status))
        return 'The nextERP API is still starting or unavailable. Wait a few seconds and try again.';
    return failure.response?.data?.error?.message || failure?.message || 'Something went wrong';
}
