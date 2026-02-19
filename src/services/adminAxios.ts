/**
 * services/adminAxios.ts
 * Dedicated Axios instance for ADMIN API calls.
 *
 * - Injects admin JWT from heritage-admin localStorage key
 * - On 401 → clears admin store → redirects to /admin/login
 * - Never touches user token
 */
import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export const adminAxios = axios.create({
    baseURL: BASE_URL,
    withCredentials: false,
});

// ── Request interceptor: inject admin JWT ─────────────────────────────────────
adminAxios.interceptors.request.use((config) => {
    try {
        const raw = localStorage.getItem('heritage-admin');
        if (raw) {
            const { state } = JSON.parse(raw);
            if (state?.adminToken) {
                // console.log('Admin Token Injected:', state.adminToken);
                config.headers.Authorization = `Bearer ${state.adminToken}`;
            }
        }
    } catch {
        // ignore parse errors
    }
    return config;
});

// ── Response interceptor: handle 401 & 403 ─────────────────────────────────────────
adminAxios.interceptors.response.use(
    (res) => res.data,
    (error) => {
        const originalRequest = error.config;
        const status = error.response?.status;

        if ((status === 401 || status === 403) && !originalRequest._retry) {
            originalRequest._retry = true;

            // Clear admin auth state via Store
            const { adminLogout } = require('@/features/admin/store').useAdminStore.getState();
            adminLogout();

            try {
                localStorage.removeItem('heritage-admin');
            } catch { /* ignore */ }

            // Redirect to admin login if not already there
            if (window.location.pathname !== '/admin/login') {
                import('react-hot-toast').then(({ toast }) => {
                    toast.error('Admin session expired.');
                });
                setTimeout(() => {
                    window.location.href = '/admin/login';
                }, 1000);
            }
        }
        return Promise.reject(error);
    }
);
