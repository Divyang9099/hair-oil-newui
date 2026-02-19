import { Link } from 'react-router-dom';
import { Product } from '@/types';
import { useCartStore } from '@/features/cart/store';
import { useWishlistStore } from '@/features/wishlist/store';
import { motion } from 'framer-motion';
import { ShoppingBag, Eye, Heart } from 'lucide-react';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const addToCart = useCartStore(state => state.addItem);
    const { toggleItem, hasItem } = useWishlistStore();
    const isWishlisted = hasItem(product._id);

    return (
        <div className="group relative bg-white rounded-[2.5rem] p-4 border border-heritage-gold/5 shadow-sm hover:shadow-2xl hover:shadow-heritage-gold/10 transition-all duration-500 overflow-hidden">
            <Link to={`/product/${product._id}`} className="block relative">
                <div className="aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-heritage-cream/20 relative shadow-inner">
                    <img
                        src={product.images?.[0] || 'https://via.placeholder.com/300'}
                        alt={product.name}
                        className="h-full w-full object-cover object-center transition duration-1000 group-hover:scale-110"
                    />

                    {/* Wishlist Toggle Button */}
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            toggleItem(product);
                        }}
                        className={`absolute top-4 right-4 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg ${isWishlisted ? 'bg-red-50 text-red-500 hover:bg-red-100' : 'bg-white/80 text-gray-400 hover:bg-heritage-gold hover:text-white backdrop-blur-sm'}`}
                    >
                        <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                    </button>

                    {/* Hover Stats/Icons */}
                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-4 pointer-events-none">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-heritage-green shadow-xl">
                            <Eye className="w-5 h-5" />
                        </div>
                    </div>

                    {product.isBestSeller && (
                        <span className="absolute top-4 left-4 bg-heritage-gold text-heritage-brown text-[10px] font-black uppercase tracking-[0.2em] px-4 py-2 rounded-full shadow-lg border border-white/30 backdrop-blur-sm">
                            Best Seller
                        </span>
                    )}
                </div>

                <div className="mt-8 px-4 pb-4">
                    <div className="flex justify-between items-start gap-4 mb-2">
                        <h3 className="text-2xl font-serif text-heritage-green leading-tight group-hover:text-heritage-gold transition-colors italic">
                            {product.name}
                        </h3>
                        <p className="text-xl font-bold text-heritage-brown">₹{product.price}</p>
                    </div>

                    <p className="text-sm text-gray-400 font-light mb-8 line-clamp-1 italic tracking-wide">
                        {product.shortDescription}
                    </p>

                    <div className="w-12 h-px bg-heritage-gold/20 group-hover:w-full transition-all duration-700"></div>
                </div>
            </Link>

            <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                    e.preventDefault();
                    addToCart(product);
                }}
                className="absolute bottom-6 right-6 w-14 h-14 bg-heritage-green text-white rounded-2xl flex items-center justify-center shadow-xl shadow-heritage-green/20 hover:bg-black transition-colors duration-300 transform translate-y-20 group-hover:translate-y-0 opacity-0 group-hover:opacity-100"
            >
                <ShoppingBag className="w-6 h-6" />
            </motion.button>
        </div>
    );
}
