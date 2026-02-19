/**
 * features/admin/store.ts
 * Zustand admin auth store — separate from user auth.
 * Admin login uses /api/admin/login and gets its own JWT.
 *
 * Backend admin login response: { token, user: { _id, name, email, role } }
 *
 * The admin token is injected into requests via the shared interceptor
 * in features/auth/store.ts — which reads BOTH user and admin tokens.
 */
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface AdminUser {
    _id: string;
    name: string;
    email: string;
    role: 'ROOT_ADMIN' | 'PRODUCT_MANAGER' | 'ORDER_MANAGER';
}

interface AdminAuthState {
    admin: AdminUser | null;
    adminToken: string | null;
    isAdminAuthenticated: boolean;
    adminLogin: (token: string, admin: AdminUser) => void;
    adminLogout: () => void;
}

export const useAdminStore = create<AdminAuthState>()(
    persist(
        (set) => ({
            admin: null,
            adminToken: null,
            isAdminAuthenticated: false,

            adminLogin: (token, admin) => {
                set({ adminToken: token, admin, isAdminAuthenticated: true });
            },

            adminLogout: () => {
                set({ adminToken: null, admin: null, isAdminAuthenticated: false });
            },
        }),
        {
            name: 'heritage-admin',
            partialize: (state) => ({ adminToken: state.adminToken, admin: state.admin }),
            onRehydrateStorage: () => (state) => {
                if (state?.adminToken) {
                    state.isAdminAuthenticated = true;
                }
            },
        }
    )
);
