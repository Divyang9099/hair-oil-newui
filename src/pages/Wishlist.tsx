import { useEffect } from 'react';
import { useWishlistStore } from '@/features/wishlist/store';
import { useIsAuthenticated } from '@/features/auth/store';
import ProductCard from '@/components/product/ProductCard';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Wishlist() {
    const { items, clearWishlist, fetchWishlist } = useWishlistStore();
    const isAuthenticated = useIsAuthenticated();

    // Sync with backend on mount when authenticated
    useEffect(() => {
        if (isAuthenticated) {
            fetchWishlist();
        }
    }, [isAuthenticated, fetchWishlist]);

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-6 py-24 md:py-32 text-center">
                <div className="w-20 h-20 bg-heritage-cream rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                    <Heart className="w-10 h-10 text-heritage-gold" />
                </div>
                <h1 className="text-3xl md:text-4xl font-serif text-heritage-green mb-4">Your Wishlist is Empty</h1>
                <p className="text-gray-500 mb-10 max-w-md mx-auto italic font-light px-4 text-sm md:text-base">
                    Save your favorite Ayurvedic products to your wishlist and they will appear here.
                </p>
                <Link to="/shop" className="inline-block bg-heritage-green text-white px-10 md:px-12 py-4 md:py-5 rounded-full font-bold uppercase tracking-widest hover:bg-black transition shadow-xl shadow-heritage-green/10 text-xs md:text-sm">
                    Explore Our Shop
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-6 py-10 md:py-16">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10 md:mb-12 border-b border-heritage-gold/10 pb-6 md:pb-8">
                <div>
                    <h1 className="text-4xl md:text-5xl font-serif text-heritage-green">Your Favorites</h1>
                    <p className="text-gray-500 mt-2 italic font-light text-sm md:text-base">Saved items that connect you to nature.</p>
                </div>
                <button
                    onClick={clearWishlist}
                    className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-red-400 hover:text-red-600 transition-colors border-b border-red-400/20 pb-1"
                >
                    Clear All
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-10">
                {items.map(product => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
}
