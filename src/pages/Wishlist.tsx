import { useWishlistStore } from '@/store/wishlistStore';
import ProductCard from '@/components/product/ProductCard';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Wishlist() {
    const { items, clearWishlist } = useWishlistStore();

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-6 py-32 text-center">
                <div className="w-20 h-20 bg-heritage-cream rounded-full flex items-center justify-center mx-auto mb-6">
                    <Heart className="w-10 h-10 text-heritage-gold" />
                </div>
                <h1 className="text-4xl font-serif text-heritage-green mb-4">Your Wishlist is Empty</h1>
                <p className="text-gray-500 mb-8 max-w-md mx-auto">
                    Save your favorite Ayurvedic products to your wishlist and they will appear here.
                </p>
                <Link to="/shop" className="bg-heritage-green text-white px-10 py-4 rounded-full font-semibold hover:bg-black transition">
                    Explore Our Shop
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-6 py-12">
            <div className="flex justify-between items-end mb-12">
                <div>
                    <h1 className="text-5xl font-serif text-heritage-green">Your Favorites</h1>
                    <p className="text-gray-500 mt-2">Saved items that connect you to nature.</p>
                </div>
                <button
                    onClick={clearWishlist}
                    className="text-sm border-b border-red-500 text-red-500 pb-1 hover:text-red-700 hover:border-red-700 transition"
                >
                    Clear All
                </button>
            </div>

            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8">
                {items.map(product => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
}
