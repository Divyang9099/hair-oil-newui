import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { toast } from 'react-hot-toast';
import { authApi } from '@/features/auth/api';

export default function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();



    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            await authApi.register({ name, email, password });
            toast.success('Account created! Please verify your email.');
            navigate('/verify-otp', { state: { email } });
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Registration failed. Please try again.');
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
                    <h1 className="text-3xl md:text-4xl font-serif text-heritage-green">Join the Legacy</h1>
                    <p className="text-sm md:text-base text-gray-500 mt-2 font-light italic">Start your journey to healthier hair</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="block text-[10px] uppercase font-bold tracking-widest text-gray-400 ml-1">Full Name</label>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-6 py-4 rounded-xl md:rounded-2xl border border-gray-100 bg-heritage-cream/10 focus:bg-white focus:border-heritage-gold focus:ring-4 focus:ring-heritage-gold/10 outline-none transition text-sm font-medium"
                            placeholder="Divine Soul"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="block text-[10px] uppercase font-bold tracking-widest text-gray-400 ml-1">Email Address</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-6 py-4 rounded-xl md:rounded-2xl border border-gray-100 bg-heritage-cream/10 focus:bg-white focus:border-heritage-gold focus:ring-4 focus:ring-heritage-gold/10 outline-none transition text-sm font-medium"
                            placeholder="divine@example.com"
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

                    <p className="text-[10px] text-center text-gray-400 font-medium leading-relaxed uppercase tracking-wider">
                        By signing up, you agree to our <a href="#" className="underline hover:text-heritage-gold transition">Terms</a> and <a href="#" className="underline hover:text-heritage-gold transition">Privacy Policy</a>.
                    </p>

                    <Button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-6 md:py-8 rounded-xl md:rounded-2xl bg-heritage-green hover:bg-black text-white text-base md:text-lg font-bold shadow-xl shadow-heritage-green/20 transition-all hover:scale-[1.01] min-h-[56px]"
                    >
                        {isLoading ? 'Creating Account...' : 'Create Account'}
                    </Button>
                </form>

                <div className="mt-8 md:mt-10 text-center">
                    <p className="text-[10px] md:text-sm text-gray-400 uppercase font-black tracking-widest">
                        Already have an account? {' '}
                        <Link to="/login" className="text-heritage-gold hover:underline">Sign In</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

