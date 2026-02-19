import { useState } from 'react';
import { motion } from 'framer-motion';
import { authApi } from '@/features/auth/api';
import { Button } from '@/components/ui/button';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Lock, AlertCircle, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ResetPassword() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    // Expect email to be manually entered or passed? 
    // Usually reset flow implies a token in URL, but the user's backend might use OTP or direct link.
    // Based on `api.ts`, resetPassword takes { email, otp, newPassword }.
    // If the user arrived here from an email link, it might have OTP?
    // Let's assume the user enters EMAIL + OTP + NEW PASSWORD manually for now, 
    // or we prepopulate if params exist.

    const [formData, setFormData] = useState({
        email: searchParams.get('email') || '',
        otp: '',
        newPassword: '',
        confirmPassword: ''
    });

    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMsg(null);

        if (formData.newPassword !== formData.confirmPassword) {
            setErrorMsg("Passwords do not match");
            return;
        }

        if (formData.newPassword.length < 6) {
            setErrorMsg("Password must be at least 6 characters");
            return;
        }

        setIsLoading(true);

        try {
            await authApi.resetPassword({
                email: formData.email,
                otp: formData.otp,
                newPassword: formData.newPassword
            });
            setIsSuccess(true);
            toast.success('Password reset successfully');
            setTimeout(() => {
                navigate('/login');
            }, 3000);
        } catch (error: any) {
            console.error('Reset password error:', error);
            const msg = error.response?.data?.message || 'Failed to reset password';
            setErrorMsg(msg);
            toast.error(msg);
        } finally {
            setIsLoading(false);
        }
    };

    if (isSuccess) {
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
                        <h2 className="text-2xl font-serif text-heritage-green mb-2">Password Reset!</h2>
                        <p className="text-gray-500 text-sm mb-8">
                            Your password has been updated. Redirecting you to login...
                        </p>
                        <Link to="/login">
                            <Button className="w-full bg-heritage-green hover:bg-black text-white py-6 rounded-xl font-bold uppercase tracking-widest text-xs">
                                Login Now
                            </Button>
                        </Link>
                    </motion.div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-heritage-cream/20 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-serif text-heritage-green">Reset Password</h2>
                    <p className="mt-2 text-gray-500">Create a new secure password</p>
                </div>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white py-8 px-4 shadow-xl sm:rounded-3xl sm:px-10 border border-heritage-gold/10"
                >
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        {/* Email Field */}
                        <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Email Address</label>
                            <input
                                name="email"
                                type="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="appearance-none block w-full px-3 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-heritage-gold/50 focus:border-heritage-gold transition sm:text-sm"
                                placeholder="Confirm your email"
                            />
                        </div>

                        {/* OTP Field */}
                        <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">OTP Code</label>
                            <input
                                name="otp"
                                type="text"
                                required
                                value={formData.otp}
                                onChange={handleChange}
                                className="appearance-none block w-full px-3 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-heritage-gold/50 focus:border-heritage-gold transition sm:text-sm tracking-widest"
                                placeholder="Enter code sent to email"
                            />
                        </div>

                        {/* New Password */}
                        <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">New Password</label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-gray-400" />
                                </span>
                                <input
                                    name="newPassword"
                                    type={showPassword ? "text" : "password"}
                                    required
                                    value={formData.newPassword}
                                    onChange={handleChange}
                                    className="appearance-none block w-full pl-10 pr-10 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-heritage-gold/50 focus:border-heritage-gold transition sm:text-sm"
                                    placeholder="Min. 6 characters"
                                />
                                <button
                                    type="button"
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                </button>
                            </div>
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Confirm Password</label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-gray-400" />
                                </span>
                                <input
                                    name="confirmPassword"
                                    type="password"
                                    required
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    className="appearance-none block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-heritage-gold/50 focus:border-heritage-gold transition sm:text-sm"
                                    placeholder="Re-enter password"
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
                            {isLoading ? 'Resetting...' : 'Reset Password'}
                        </Button>
                    </form>
                </motion.div>
            </div>
        </div>
    );
}
