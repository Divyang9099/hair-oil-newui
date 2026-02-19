
import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { toast } from 'react-hot-toast';
import { authApi } from '@/features/auth/api';
import { useAuthStore } from '@/features/auth/store';
import { useCartStore } from '@/features/cart/store';
import { ShieldCheck, RefreshCw } from 'lucide-react';

export default function VerifyOtp() {
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [isLoading, setIsLoading] = useState(false);
    const [timer, setTimer] = useState(30);
    const [canResend, setCanResend] = useState(false);

    const navigate = useNavigate();
    const location = useLocation();
    const email = location.state?.email;
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    const user = useAuthStore(s => s.user);

    useEffect(() => {
        if (user?.isVerified) {
            navigate('/');
            return;
        }

        if (!email) {
            toast.error('Email not found. Please register again.');
            navigate('/register');
        }

        // Timer countdown
        const interval = setInterval(() => {
            setTimer((prev) => {
                if (prev <= 1) {
                    clearInterval(interval);
                    setCanResend(true);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [email, navigate]);

    const handleChange = (index: number, value: string) => {
        // Allow numbers only
        if (!/^\d*$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Auto move to next input if value is entered
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }

        // Auto submit if all 6 filled
        if (index === 5 && value && newOtp.every(digit => digit !== '')) {
            handleSubmit(newOtp.join(''));
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e: React.ClipboardEvent) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text').slice(0, 6).split('');
        if (pastedData.some(char => !/^\d$/.test(char))) return;

        const newOtp = [...otp];
        pastedData.forEach((char, i) => {
            if (i < 6) newOtp[i] = char;
        });
        setOtp(newOtp);

        // Focus last filled or next empty
        const lastIndex = Math.min(pastedData.length, 5);
        inputRefs.current[lastIndex]?.focus();

        if (newOtp.every(d => d !== '')) {
            handleSubmit(newOtp.join(''));
        }
    };

    const { login } = useAuthStore();
    const cart = useCartStore();

    const handleSubmit = async (otpValue: string | React.FormEvent) => {
        if (typeof otpValue !== 'string') {
            otpValue.preventDefault();
            otpValue = otp.join('');
        }

        if (otpValue.length !== 6) return;

        setIsLoading(true);
        try {
            const res = await authApi.verifyOtp({ email, otp: otpValue });

            // Auto Login
            if (res.token && res.user) {
                login(res.token, res.user);
                // Sync cart
                await cart.fetchCart();
                toast.success('Account verified and logged in!');

                // Redirect back to where they came from
                const from = location.state?.from?.pathname || '/';
                navigate(from);
            } else {
                toast.success('Account verified! Please login.');
                navigate('/login');
            }
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Verification failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleResend = async () => {
        if (!email || !canResend) return;
        const loadingToast = toast.loading('Resending code...');
        try {
            await authApi.resendOtp(email);
            toast.success('Verification code resent!', { id: loadingToast });
            setTimer(30);
            setCanResend(false);

            // Restart timer
            const interval = setInterval(() => {
                setTimer((prev) => {
                    if (prev <= 1) {
                        clearInterval(interval);
                        setCanResend(true);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);

        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Failed to resend code', { id: loadingToast });
        }
    };

    // Format timer as MM:SS (though strictly simplified for seconds here)
    const formattedTimer = `00:${timer.toString().padStart(2, '0')}`;

    return (
        <div className="min-h-[85vh] flex items-center justify-center bg-heritage-cream/20 px-6 py-12">
            <div className="w-full max-w-md bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-heritage-gold/10">
                <div className="text-center mb-8 md:mb-10">
                    <div className="w-16 h-16 bg-heritage-green rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-heritage-green/20">
                        <ShieldCheck className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-serif text-heritage-green">Verify Account</h1>
                    <p className="text-sm md:text-base text-gray-500 mt-3 font-light italic">
                        Enter the 6-digit code sent to<br /><span className="font-bold text-heritage-brown not-italic">{email}</span>
                    </p>
                </div>

                <form onSubmit={(e) => handleSubmit(e)} className="space-y-8">
                    <div className="flex justify-between gap-2 md:gap-3">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                ref={(el) => (inputRefs.current[index] = el)}
                                type="text"
                                maxLength={1}
                                value={digit}
                                onChange={(e) => handleChange(index, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                onPaste={handlePaste}
                                className="w-10 h-12 md:w-14 md:h-16 text-center text-xl md:text-2xl font-bold rounded-xl border border-gray-200 bg-heritage-cream/10 focus:bg-white focus:border-heritage-gold focus:ring-4 focus:ring-heritage-gold/10 outline-none transition caret-heritage-gold"
                            />
                        ))}
                    </div>

                    <Button
                        type="submit"
                        disabled={isLoading || otp.some(d => d === '')}
                        className="w-full py-6 md:py-8 rounded-xl md:rounded-2xl bg-heritage-green hover:bg-black text-white text-base md:text-lg font-bold shadow-xl shadow-heritage-green/20 transition-all hover:scale-[1.01] min-h-[56px]"
                    >
                        {isLoading ? 'Verifying...' : 'Confirm Verification'}
                    </Button>

                    <div className="text-center space-y-2">
                        <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                            Code expires in {formattedTimer}
                        </p>
                        <button
                            type="button"
                            onClick={handleResend}
                            disabled={!canResend}
                            className={`flex items-center justify-center gap-2 mx-auto text-xs font-bold uppercase tracking-widest transition-colors ${canResend ? 'text-heritage-gold hover:text-heritage-green cursor-pointer' : 'text-gray-300 cursor-not-allowed'}`}
                        >
                            <RefreshCw className={`w-3 h-3 ${!canResend && 'animate-spin'}`} />
                            Resend Code
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
