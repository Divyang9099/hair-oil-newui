import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '@/features/auth/store';
import { useCartStore } from '@/features/cart/store';
import { useWishlistStore } from '@/features/wishlist/store';
import { authApi } from '@/features/auth/api';
import { Button } from '@/components/ui/button';
import { toast } from 'react-hot-toast';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const login = useAuthStore(state => state.login);
    const { mergeGuestCart, fetchCart } = useCartStore();
    const { mergeGuestWishlist, fetchWishlist } = useWishlistStore();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const response = await authApi.login({ email, password });
            login(response.token, response.user);

            // Sync Cart & Wishlist
            await Promise.all([
                mergeGuestCart(),
                mergeGuestWishlist()
            ]);
            // Fetch latest state
            await Promise.all([
                fetchCart(),
                fetchWishlist()
            ]);

            toast.success('Welcome back to the ritual.');
            navigate('/');
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Invalid email or password');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-[85vh] flex items-center justify-center bg-heritage-cream/20 px-6 py-12">
            <div className="w-full max-w-md bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-heritage-gold/10">
                <div className="text-center mb-8 md:mb-10">
                    <div className="w-14 h-14 md:w-16 md:h-16 bg-heritage-green rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                        <span className="text-white text-2xl md:text-3xl">🌿</span>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-serif text-heritage-green">Welcome Back</h1>
                    <p className="text-sm md:text-base text-gray-500 mt-2 font-light italic">Enter your details to rejoin the ritual</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="block text-[10px] uppercase font-bold tracking-widest text-gray-400 ml-1">Email Address</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-6 py-4 rounded-xl md:rounded-2xl border border-gray-100 bg-heritage-cream/10 focus:bg-white focus:border-heritage-gold focus:ring-4 focus:ring-heritage-gold/10 outline-none transition text-sm font-medium"
                            placeholder="grandma@secret.com"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="block text-[10px] uppercase font-bold tracking-widest text-gray-400 ml-1">Password</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-6 py-4 rounded-xl md:rounded-2xl border border-gray-100 bg-heritage-cream/10 focus:bg-white focus:border-heritage-gold focus:ring-4 focus:ring-heritage-gold/10 outline-none transition text-sm font-medium"
                            placeholder="••••••••"
                        />
                    </div>

                    <div className="text-right">
                        <Link to="/forgot-password" title="Feature coming soon" className="text-[10px] uppercase font-extrabold tracking-widest text-heritage-gold hover:text-heritage-green transition">Forgot Password?</Link>
                    </div>

                    <Button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-6 md:py-8 rounded-xl md:rounded-2xl bg-heritage-green hover:bg-black text-white text-base md:text-lg font-bold shadow-xl shadow-heritage-green/20 transition-all hover:scale-[1.01] min-h-[56px]"
                    >
                        {isLoading ? 'Signing in...' : 'Sign In'}
                    </Button>
                </form>

                <div className="mt-8 md:mt-10 text-center">
                    <p className="text-[10px] md:text-sm text-gray-400 uppercase font-black tracking-widest">
                        Don't have an account? {' '}
                        <Link to="/register" className="text-heritage-gold hover:underline">Create Account</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

//