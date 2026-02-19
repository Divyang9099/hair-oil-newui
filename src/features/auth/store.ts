/**
 * features/auth/store.ts
 * Zustand user auth store — persists token & user across sessions.
 *
 * Token injection is handled by userAxios interceptor (reads localStorage directly).
 * This store is the source of truth for React UI state only.
 */
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '@/types';

interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    login: (token: string, user: User) => void;
    logout: () => void;
    setUser: (user: User) => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            token: null,
            isAuthenticated: false,

            login: (token, user) => {
                set({ token, user, isAuthenticated: true });
            },

            logout: () => {
                set({ token: null, user: null, isAuthenticated: false });
            },

            setUser: (user) => {
                set({ user });
            },
        }),
        {
            name: 'heritage-auth',
            partialize: (state) => ({ token: state.token, user: state.user }),
            onRehydrateStorage: () => (state) => {
                if (state?.token) {
                    state.isAuthenticated = true;
                }
            },
        }
    )
);

// Convenience selector hooks
export const useCurrentUser = () => useAuthStore((s) => s.user);
export const useIsAuthenticated = () => useAuthStore((s) => s.isAuthenticated);
