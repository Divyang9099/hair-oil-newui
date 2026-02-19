/**
 * services/userAxios.ts
 * Dedicated Axios instance for USER (customer) API calls.
 *
 * - Injects user JWT from heritage-auth localStorage key
 * - On 401 → clears user store → redirects to /login
 * - Never touches admin token
 */
import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export const userAxios = axios.create({
    baseURL: BASE_URL,
    withCredentials: false,
});

// ── Request interceptor: inject user JWT ──────────────────────────────────────
userAxios.interceptors.request.use((config) => {
    try {
        const raw = localStorage.getItem('heritage-auth');
        if (raw) {
            const { state } = JSON.parse(raw);
            if (state?.token) {
                config.headers.Authorization = `Bearer ${state.token}`;
            }
        }
    } catch {
        // ignore parse errors
    }
    return config;
});

// ── Response interceptor: handle 401 ─────────────────────────────────────────
userAxios.interceptors.response.use(
    (res) => res.data,
    (error) => {
        const originalRequest = error.config;

        // Prevent infinite loops
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            // Clear user auth state via Store
            const { logout } = require('@/features/auth/store').useAuthStore.getState();
            logout();

            // Clear local storage explicitly just in case
            try {
                localStorage.removeItem('heritage-auth');
            } catch { /* ignore */ }

            // Redirect to login if not already there
            if (window.location.pathname !== '/login') {
                import('react-hot-toast').then(({ toast }) => {
                    toast.error('Session expired. Please login again.');
                });
                setTimeout(() => {
                    window.location.href = '/login';
                }, 1000);
            }
        }
        return Promise.reject(error);
    }
);
