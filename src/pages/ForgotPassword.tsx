import { useState } from 'react';
import { motion } from 'framer-motion';
import { authApi } from '@/features/auth/api';
import { Button } from '@/components/ui/button';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, AlertCircle, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isSent, setIsSent] = useState(false);

    // Additional state for potential error message display
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setErrorMsg(null);

        try {
            await authApi.forgotPassword(email);
            setIsSent(true);
            toast.success('Reset link sent to your email');
        } catch (error: any) {
            console.error('Forgot password error:', error);
            const msg = error.response?.data?.message || 'Failed to send reset email';
            setErrorMsg(msg);
            toast.error(msg);
        } finally {
            setIsLoading(false);
        }
    };

    if (isSent) {
        return (
            <div className="min-h-screen bg-heritage-cream/20 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
                <div className="sm:mx-auto sm:w-full sm:max-w-md">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white py-8 px-4 shadow-xl sm:rounded-3xl sm:px-10 border border-heritage-gold/10 text-center"
                    >
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle2 className="w-8 h-8 text-green-600" />
                        </div>
                        <h2 className="text-2xl font-serif text-heritage-green mb-2">OTP Sent!</h2>
                        <p className="text-gray-500 text-sm mb-8">
                            We have sent a 6-digit verification code to <strong>{email}</strong>. Please check your inbox (and spam).
                        </p>

                        <div className="space-y-4">
                            <Link to={`/reset-password?email=${encodeURIComponent(email)}`}>
                                <Button className="w-full bg-heritage-green hover:bg-black text-white py-6 rounded-xl font-bold uppercase tracking-widest text-xs">
                                    Enter Code & Reset Password
                                </Button>
                            </Link>
                            <button
                                onClick={() => setIsSent(false)}
                                className="text-sm text-gray-400 hover:text-heritage-gold font-bold underline decoration-dotted"
                            >
                                Try another email
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-heritage-cream/20 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <Link to="/login" className="flex items-center gap-2 text-heritage-gold font-bold uppercase tracking-widest text-[10px] mb-8 justify-center hover:text-heritage-green transition">
                    <ArrowLeft className="w-4 h-4" /> Back to Login
                </Link>
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-serif text-heritage-green">Forgot Password?</h2>
                    <p className="mt-2 text-gray-500">No worries, we'll send you reset instructions.</p>
                </div>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white py-8 px-4 shadow-xl sm:rounded-3xl sm:px-10 border border-heritage-gold/10"
                >
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="email" className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                                Email Address
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="appearance-none block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-heritage-gold/50 focus:border-heritage-gold transition sm:text-sm"
                                    placeholder="Enter your registered email"
                                />
                            </div>
                        </div>

                        {errorMsg && (
                            <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 p-3 rounded-lg border border-red-100">
                                <AlertCircle className="w-4 h-4 shrink-0" />
                                <span>{errorMsg}</span>
                            </div>
                        )}

                        <Button
                            type="submit"
                            disabled={isLoading}
                            className="w-full flex justify-center py-6 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-heritage-green hover:bg-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-heritage-green disabled:opacity-50 transition-all uppercase tracking-widest disabled:cursor-not-allowed"
                        >
                            {isLoading ? 'Sending...' : 'Send Reset Link'}
                        </Button>
                    </form>
                </motion.div>
            </div>
        </div>
    );
}
