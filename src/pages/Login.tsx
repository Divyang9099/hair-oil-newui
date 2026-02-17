import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
// import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/button';
import { toast } from 'react-hot-toast';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    // const login = useAuthStore(state => state.login);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            // Mock login for now
            // In real app, this would be an API call to get a JWT token
            if (email && password) {
                // Simulate network delay
                await new Promise(resolve => setTimeout(resolve, 1000));

                // Mock JWT token containing user info
                // This is just for demonstration since we don't have a real backend yet
                // const mockToken = "mock_token";
                // Note: Real login would decode this in store
                // For now, let's just manually set a user in the store if we want to bypass decode
                // But authStore uses jwtDecode, so let's stick to the flow or mock the token

                toast.success('Successfully signed in!');
                // We'll just navigation to home for now as mock
                // login(mockToken); // This would error if mockToken isn't real JWT

                // For demonstration, let's just navigate
                navigate('/');
            }
        } catch (error) {
            toast.error('Invalid email or password');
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
                    <h1 className="text-4xl font-serif text-heritage-green">Welcome Back</h1>
                    <p className="text-gray-500 mt-2">Sign in to your heritage account</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-heritage-gold focus:ring-2 focus:ring-heritage-gold/20 outline-none transition"
                            placeholder="grandma@secret.com"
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

                    <div className="text-right text-sm">
                        <a href="#" className="text-heritage-gold hover:text-heritage-green transition">Forgot Password?</a>
                    </div>

                    <Button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-6 rounded-2xl bg-heritage-green hover:bg-black text-white text-lg font-semibold shadow-lg shadow-heritage-green/20"
                    >
                        {isLoading ? 'Signing in...' : 'Sign In'}
                    </Button>
                </form>

                <div className="mt-10 text-center">
                    <p className="text-gray-500">
                        Don't have an account? {' '}
                        <Link to="/register" className="text-heritage-gold font-semibold hover:underline">Create Account</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
