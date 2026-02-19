import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminApi } from '@/features/admin/api';
import { useAdminStore } from '@/features/admin/store';
import { toast } from 'react-hot-toast';
import { Lock, Mail, Eye, EyeOff } from 'lucide-react';

export default function AdminLogin() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const { adminLogin } = useAdminStore();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password) {
            toast.error('Please enter email and password.');
            return;
        }
        setIsLoading(true);
        try {
            const res = await adminApi.login({ email, password });
            adminLogin(res.token, res.user);
            toast.success(`Welcome back, ${res.user.name}!`);
            navigate('/admin');
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Invalid credentials.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-heritage-cream/20 flex items-center justify-center px-4">
            <div className="w-full max-w-md">
                {/* Header */}
                <div className="text-center mb-10">
                    <div className="w-16 h-16 bg-heritage-green rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-heritage-green/20">
                        <Lock className="w-8 h-8 text-heritage-gold" />
                    </div>
                    <h1 className="text-3xl font-serif text-heritage-green">Admin Portal</h1>
                    <p className="text-gray-400 text-sm mt-2 italic">Restricted access — authorized personnel only</p>
                </div>

                {/* Form */}
                <form
                    onSubmit={handleSubmit}
                    className="bg-white rounded-3xl shadow-2xl shadow-heritage-green/5 border border-heritage-gold/10 p-8 md:p-10 space-y-6"
                >
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 flex items-center gap-2">
                            <Mail className="w-3 h-3" /> Admin Email
                        </label>
                        <input
                            id="admin-email"
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            placeholder="admin@heritage.com"
                            required
                            className="w-full px-5 py-4 rounded-2xl border border-gray-100 bg-heritage-cream/10 focus:bg-white focus:border-heritage-gold focus:ring-4 focus:ring-heritage-gold/10 outline-none transition text-sm font-medium"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 flex items-center gap-2">
                            <Lock className="w-3 h-3" /> Password
                        </label>
                        <div className="relative">
                            <input
                                id="admin-password"
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                placeholder="••••••••"
                                required
                                className="w-full px-5 py-4 pr-12 rounded-2xl border border-gray-100 bg-heritage-cream/10 focus:bg-white focus:border-heritage-gold focus:ring-4 focus:ring-heritage-gold/10 outline-none transition text-sm font-medium"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-heritage-green transition"
                            >
                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>

                    <button
                        id="admin-login-btn"
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-4 bg-heritage-green text-white rounded-2xl font-bold text-sm uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-heritage-green/20 hover:scale-[1.01] disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {isLoading ? 'Authenticating...' : 'Access Dashboard'}
                    </button>
                </form>

                <p className="text-center text-xs text-gray-400 mt-6">
                    Heritage Hair Oil — Admin Panel v1.0
                </p>
            </div>
        </div>
    );
}
