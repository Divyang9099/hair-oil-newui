import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { toast } from 'react-hot-toast';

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
            // Mock registration
            await new Promise(resolve => setTimeout(resolve, 1500));
            toast.success('Account created successfully!');
            navigate('/login');
        } catch (error) {
            toast.error('Registration failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center bg-heritage-cream/20 px-6 py-12">
            <div className="w-full max-w-md bg-white p-10 rounded-3xl shadow-xl border border-heritage-gold/10">
                <div className="text-center mb-10">
                    <div className="w-16 h-16 bg-heritage-green rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                        <span className="text-white text-3xl">🌿</span>
                    </div>
                    <h1 className="text-4xl font-serif text-heritage-green">Join the Legacy</h1>
                    <p className="text-gray-500 mt-2">Start your journey to healthier hair</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-heritage-gold focus:ring-2 focus:ring-heritage-gold/20 outline-none transition"
                            placeholder="Divine Soul"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-heritage-gold focus:ring-2 focus:ring-heritage-gold/20 outline-none transition"
                            placeholder="divine@example.com"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-heritage-gold focus:ring-2 focus:ring-heritage-gold/20 outline-none transition"
                            placeholder="••••••••"
                        />
                    </div>

                    <p className="text-xs text-center text-gray-400">
                        By signing up, you agree to our <a href="#" className="underline">Terms of Service</a> and <a href="#" className="underline">Privacy Policy</a>.
                    </p>

                    <Button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-6 rounded-2xl bg-heritage-green hover:bg-black text-white text-lg font-semibold shadow-lg shadow-heritage-green/20"
                    >
                        {isLoading ? 'Creating Account...' : 'Create Account'}
                    </Button>
                </form>

                <div className="mt-10 text-center">
                    <p className="text-gray-500">
                        Already have an account? {' '}
                        <Link to="/login" className="text-heritage-gold font-semibold hover:underline">Sign In</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
