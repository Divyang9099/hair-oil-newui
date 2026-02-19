import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { toast } from 'react-hot-toast';
import { authApi } from '@/features/auth/api';

export default function VerifyOtp() {
    const [otp, setOtp] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const email = location.state?.email;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!email) {
            toast.error('Email not found. Please register again.');
            navigate('/register');
            return;
        }

        setIsLoading(true);

        try {
            await authApi.verifyOtp({ email, otp });
            toast.success('Account verified! Please login.');
            navigate('/login');
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Verification failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-[85vh] flex items-center justify-center bg-heritage-cream/20 px-6 py-12">
            <div className="w-full max-w-md bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-heritage-gold/10">
                <div className="text-center mb-8 md:mb-10">
                    <div className="w-14 h-14 md:w-16 md:h-16 bg-heritage-green rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                        <span className="text-white text-2xl md:text-3xl">🛡️</span>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-serif text-heritage-green">Verify Account</h1>
                    <p className="text-sm md:text-base text-gray-500 mt-2 font-light italic">
                        Enter the OTP sent to {email}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="block text-[10px] uppercase font-bold tracking-widest text-gray-400 ml-1">One-Time Password</label>
                        <input
                            type="text"
                            required
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            className="w-full px-6 py-4 rounded-xl md:rounded-2xl border border-gray-100 bg-heritage-cream/10 focus:bg-white focus:border-heritage-gold focus:ring-4 focus:ring-heritage-gold/10 outline-none transition text-sm font-medium text-center tracking-[0.5em] text-xl"
                            placeholder="123456"
                            maxLength={6}
                        />
                    </div>

                    <Button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-6 md:py-8 rounded-xl md:rounded-2xl bg-heritage-green hover:bg-black text-white text-base md:text-lg font-bold shadow-xl shadow-heritage-green/20 transition-all hover:scale-[1.01] min-h-[56px]"
                    >
                        {isLoading ? 'Verifying...' : 'Verify Email'}
                    </Button>
                </form>
            </div>
        </div>
    );
}
