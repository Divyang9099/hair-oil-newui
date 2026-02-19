/**
 * hooks/useAuth.ts
 * Convenience hook for auth state + actions.
 * On login: merges guest cart + wishlist with backend.
 * On logout: clears all stores.
 */
import { useAuthStore } from '@/features/auth/store';
import { authApi } from '@/features/auth/api';
import { useCartStore } from '@/features/cart/store';
import { useWishlistStore } from '@/features/wishlist/store';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

export const useAuth = () => {
    const { user, token, isAuthenticated, login, logout } = useAuthStore();
    const { mergeGuestCart } = useCartStore();
    const { mergeGuestWishlist } = useWishlistStore();
    const navigate = useNavigate();

    const handleLogin = async (email: string, password: string) => {
        const res = await authApi.login({ email, password });
        login(res.data.token, res.data.user);
        // Merge any guest cart/wishlist items into the backend
        await Promise.allSettled([mergeGuestCart(), mergeGuestWishlist()]);
        toast.success('Welcome back!');
        navigate('/');
    };

    const handleLogout = () => {
        logout();
        toast.success('Logged out successfully.');
        navigate('/login');
    };

    return { user, token, isAuthenticated, handleLogin, handleLogout };
};
