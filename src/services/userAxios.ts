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
        if (error.response?.status === 401) {
            // Clear user auth state
            try {
                localStorage.removeItem('heritage-auth');
            } catch { /* ignore */ }
            // Redirect to login (avoid importing router to prevent circular deps)
            if (window.location.pathname !== '/login') {
                window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    }
);
