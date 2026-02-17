import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { jwtDecode } from 'jwt-decode';
import { User } from '@/types';

interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    login: (token: string) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            token: null,
            isAuthenticated: false,
            login: (token) => {
                const decoded: any = jwtDecode(token);
                // Assuming the token has { user: User } structure inside
                set({ token, user: decoded.user, isAuthenticated: true });
            },
            logout: () => {
                set({ token: null, user: null, isAuthenticated: false });
                localStorage.removeItem('token');
            },
        }),
        {
            name: 'heritage-auth',
            partialize: (state) => ({ token: state.token }),
        }
    )
);

export const useCurrentUser = () => {
    const { user, isAuthenticated } = useAuthStore();
    return { user, isAuthenticated };
};
