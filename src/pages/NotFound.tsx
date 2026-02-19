import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-heritage-cream/20 text-center px-4">
            <h1 className="text-9xl font-serif text-heritage-green font-bold opacity-20">404</h1>
            <h2 className="text-3xl md:text-5xl font-serif text-heritage-brown mb-6 -mt-12">Page Not Found</h2>
            <p className="text-gray-500 font-light mb-8 max-w-md mx-auto">
                The path you seek is veiled in mist. Return to the sanctuary and begin your journey anew.
            </p>
            <Link
                to="/"
                className="bg-heritage-gold text-heritage-brown px-8 py-3 rounded-full font-bold uppercase tracking-widest hover:bg-heritage-brown hover:text-white transition-colors flex items-center gap-2"
            >
                <Home className="w-4 h-4" />
                Back Home
            </Link>
        </div>
    );
}
