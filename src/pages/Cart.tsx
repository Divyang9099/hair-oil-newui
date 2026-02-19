import { Link } from 'react-router-dom';
import { useCartStore } from '@/features/cart/store';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

export default function Cart() {
    const { items, removeItem, updateQuantity, totalPrice, totalItems } = useCartStore();

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-6 py-20 md:py-32 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-20 h-20 md:w-24 md:h-24 bg-heritage-cream rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner"
                >
                    <ShoppingBag className="w-8 h-8 md:w-10 md:h-10 text-heritage-gold" />
                </motion.div>
                <h1 className="text-3xl md:text-4xl font-serif text-heritage-green mb-4">Your Ritual Bag is Empty</h1>
                <p className="text-gray-500 mb-10 max-w-md mx-auto italic font-light px-4">
                    It seems you haven't selected any sacred blends yet. Our 20-year legacy is waiting for you.
                </p>
                <Link to="/shop">
                    <Button className="bg-heritage-green text-white hover:bg-black px-10 md:px-12 py-6 md:py-7 rounded-full text-base md:text-lg font-bold shadow-xl shadow-heritage-green/10 transition-all hover:scale-105 min-h-[56px]">
                        Start Your Journey
                    </Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-heritage-cream/10 min-h-screen pb-16 md:pb-24">
            <div className="container mx-auto px-6 py-10 md:py-16">
                <header className="mb-8 md:mb-12 border-b border-heritage-gold/10 pb-6 md:pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-serif text-heritage-green mb-2">Your Ritual Bag</h1>
                        <p className="text-gray-500 italic font-light text-sm">Ready for your hair transformation? ({totalItems} items)</p>
                    </div>
                    <Link to="/shop" className="text-heritage-gold font-bold text-xs md:text-sm tracking-widest hover:text-heritage-green transition border-b border-heritage-gold pb-1 uppercase w-fit">
                        &larr; Back to Shop
                    </Link>
                </header>

                <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
                    {/* Cart Items List */}
                    <div className="w-full lg:w-2/3 space-y-6 md:space-y-8">
                        <AnimatePresence mode="popLayout">
                            {items.map((item) => (
                                <motion.div
                                    key={item.product._id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="flex flex-col sm:flex-row gap-6 md:gap-8 p-6 md:p-8 border border-white rounded-3xl md:rounded-[2rem] bg-white/80 backdrop-blur shadow-sm hover:shadow-md transition-all group relative"
                                >
                                    {/* Product Image Thumbnail */}
                                    <div className="w-full sm:w-28 md:w-32 aspect-[4/3] sm:aspect-square flex-shrink-0 bg-heritage-cream/20 rounded-2xl overflow-hidden border border-heritage-gold/5 relative group-hover:shadow-lg transition-shadow">
                                        <img
                                            src={Array.isArray(item.product.images) ? item.product.images[0] : 'https://via.placeholder.com/150'}
                                            alt={item.product.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                                        />
                                    </div>

                                    <div className="flex-1 flex flex-col justify-between">
                                        <div className="flex justify-between items-start gap-4">
                                            <div className="space-y-1">
                                                <h3 className="font-serif text-xl md:text-2xl text-heritage-green group-hover:text-heritage-gold transition">
                                                    <Link to={`/product/${item.product._id}`}>{item.product.name}</Link>
                                                </h3>
                                                <p className="text-[10px] md:text-xs text-gray-400 uppercase tracking-[0.2em] font-bold">
                                                    {typeof item.product.category === 'object' ? (item.product.category as any).name : item.product.category}
                                                </p>
                                            </div>
                                            <div className="text-lg md:text-xl font-bold text-heritage-brown">₹{item.product.price * item.quantity}</div>
                                        </div>

                                        <div className="flex items-center justify-between mt-6 md:mt-8">
                                            {/* Quantity Controls */}
                                            <div className="flex items-center gap-4 md:gap-5 bg-heritage-cream/40 rounded-full px-4 md:px-5 py-2 border border-heritage-gold/5 min-h-[44px]">
                                                <button
                                                    onClick={() => updateQuantity(item.product._id, item.quantity - 1)}
                                                    disabled={item.quantity <= 1}
                                                    className="w-6 md:w-8 h-6 md:h-8 flex items-center justify-center hover:text-heritage-gold disabled:opacity-20 transition"
                                                >
                                                    <Minus className="w-4 h-4" />
                                                </button>
                                                <span className="w-4 text-center text-xs md:text-sm font-black font-serif">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                                                    disabled={item.quantity >= item.product.stock}
                                                    className="w-6 md:w-8 h-6 md:h-8 flex items-center justify-center hover:text-heritage-gold transition disabled:opacity-20 disabled:cursor-not-allowed"
                                                >
                                                    <Plus className="w-4 h-4" />
                                                </button>
                                            </div>

                                            <button
                                                onClick={() => removeItem(item.product._id)}
                                                className="flex items-center gap-2 text-[10px] font-bold text-red-300 hover:text-red-500 transition-colors uppercase tracking-widest min-h-[44px]"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                                <span className="hidden sm:inline">Remove Item</span>
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* Order Summary */}
                    <div className="w-full lg:w-1/3">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white p-8 md:p-10 rounded-3xl md:rounded-[2.5rem] border border-heritage-gold/10 shadow-xl shadow-heritage-gold/5 sticky top-32"
                        >
                            <h3 className="font-serif text-2xl border-b border-heritage-gold/20 pb-4 md:pb-6 mb-6 md:mb-8 text-heritage-green italic">Bag Summary</h3>

                            <div className="space-y-4 mb-8 text-sm md:text-base">
                                <div className="flex justify-between text-gray-500 font-light italic">
                                    <span>Subtotal Investment</span>
                                    <span>₹{totalPrice}</span>
                                </div>
                                <div className="flex justify-between text-gray-500 font-light italic">
                                    <span>Shipping Ritual</span>
                                    <span className="text-heritage-gold">Complimentary</span>
                                </div>
                                <div className="flex justify-between text-gray-500 font-light italic">
                                    <span>Sacred Taxes</span>
                                    <span>Included</span>
                                </div>
                            </div>

                            <div className="border-t border-heritage-gold/20 pt-6 flex justify-between items-end mb-8 md:mb-10">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Total Investment</span>
                                <span className="text-3xl md:text-4xl font-serif text-heritage-green font-bold">₹{totalPrice}</span>
                            </div>

                            <Link to="/checkout" className="block group">
                                <Button className="w-full bg-heritage-green hover:bg-black text-white py-6 md:py-8 rounded-xl md:rounded-2xl text-base md:text-lg font-bold shadow-xl shadow-heritage-green/20 transition-all hover:scale-[1.02] flex items-center justify-center gap-3 min-h-[60px]">
                                    Continue to Checkout
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
                                </Button>
                            </Link>

                            <div className="mt-10 md:mt-12 space-y-4">
                                <div className="flex items-center gap-3 text-heritage-gold/80 font-bold text-[10px] uppercase tracking-widest">
                                    <ShieldCheck className="w-4 h-4" />
                                    <span>Secure Ayurvedic Portal</span>
                                </div>
                                <p className="text-[9px] md:text-[10px] text-gray-400 leading-relaxed font-black uppercase tracking-[0.1em]">
                                    We accept all major cards, UPI, and digital wallets via our secure heritage gateway. 256-bit SSL encrypted.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}

