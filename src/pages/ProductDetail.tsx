import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { productsApi } from '@/features/products/api';
import { QUERY_KEYS } from '@/utils/constants';
import { useCartStore } from '@/features/cart/store';
import { useWishlistStore } from '@/features/wishlist/store';
import { useAdminStore } from '@/features/admin/store';
import { Heart, ShoppingBag, ShieldCheck, Sparkles, Wind } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProductDetail() {
    const { id } = useParams();
    const [activeImage, setActiveImage] = useState<string | null>(null);
    const [quantity, setQuantity] = useState(1);
    const addToCart = useCartStore(state => state.addItem);
    const cartItems = useCartStore(state => state.items);
    const toggleWishlist = useWishlistStore(state => state.toggleItem);
    const wishlistItems = useWishlistStore(state => state.items);
    const { isAdminAuthenticated } = useAdminStore();

    const { data, isLoading } = useQuery({
        queryKey: QUERY_KEYS.PRODUCT(id!),
        queryFn: () => productsApi.getById(id!)
    });

    const product = data ?? null;

    useEffect(() => {
        window.scrollTo(0, 0);
        if (product) {
            document.title = `${product.name} | Heritage Hair Oil`;
        }
    }, [id, product]);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-screen text-heritage-green">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-heritage-gold"></div>
            </div>
        );
    }

    if (!product) {
        return <div className="text-center py-20 text-xl font-serif text-heritage-brown uppercase tracking-widest px-6">Sacred Blend Not Found.</div>;
    }

    const isInWishlist = wishlistItems.some(p => p._id === product._id);
    const currentCartQty = cartItems.find(item => item.product._id === product._id)?.quantity || 0;
    const remainingStock = Math.max(0, product.stock - currentCartQty);

    if (product.isActive === false && !isLoading) {
        if (!isAdminAuthenticated) {
            return <div className="text-center py-20 text-xl font-serif text-heritage-brown uppercase tracking-widest px-6">Product Discontinued</div>;
        }
    }

    return (
        <div className="min-h-screen bg-white">
            {product.isActive === false && isAdminAuthenticated && (
                <div className="bg-red-50 text-red-600 text-center py-2 text-xs font-bold uppercase tracking-widest border-b border-red-100">
                    Admin View: This product is inactive (Hidden from customers)
                </div>
            )}
            <div className="max-w-7xl mx-auto px-6 py-10 md:py-20 text-heritage-brown">
                <div className="flex flex-col lg:flex-row gap-12 md:gap-24">
                    {/* Sticky Gallery */}
                    <div className="w-full lg:w-1/2 lg:sticky lg:top-32 h-fit">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="aspect-[4/5] w-full overflow-hidden rounded-3xl md:rounded-[2.5rem] shadow-2xl mb-6 md:mb-8 bg-heritage-cream/20 relative border border-heritage-gold/10"
                        >
                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={activeImage || product.images[0]}
                                    src={activeImage || product.images[0] || 'https://via.placeholder.com/600'}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.4 }}
                                    className="w-full h-full object-cover"
                                    alt={product.name}
                                />
                            </AnimatePresence>
                            {product.isBestSeller && (
                                <div className="absolute top-4 left-4 md:top-6 md:left-6 bg-heritage-gold text-heritage-brown font-bold text-[10px] md:text-xs px-3 md:px-4 py-1.5 md:py-2 rounded-full shadow-lg border border-white/20">
                                    ESTEEMED FAVORITE
                                </div>
                            )}
                        </motion.div>

                        <div className="grid grid-cols-4 gap-3 md:gap-4">
                            {product.images.map((img: string, idx: number) => (
                                <motion.div
                                    key={idx}
                                    whileHover={{ y: -3 }}
                                    onClick={() => setActiveImage(img)}
                                    className={`aspect-square rounded-xl md:rounded-2xl overflow-hidden cursor-pointer border-2 transition-all duration-300 min-h-[48px] ${(activeImage === img || (!activeImage && idx === 0))
                                        ? 'border-heritage-gold ring-2 md:ring-4 ring-heritage-gold/10'
                                        : 'border-transparent hover:border-heritage-gold/50'
                                        }`}
                                >
                                    <img
                                        src={img}
                                        alt={product.name}
                                        loading="lazy"
                                        className="w-full h-full object-cover"
                                    />
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="w-full lg:w-1/2"
                    >
                        <span className="text-heritage-gold font-bold tracking-[0.2em] text-[10px] md:text-xs uppercase mb-3 md:mb-4 block">
                            {typeof product.category === 'object' ? product.category?.name : product.category}
                        </span>
                        <h1 className="text-4xl md:text-6xl font-serif text-heritage-green mb-4 leading-tight">{product.name}</h1>
                        <p className="text-lg md:text-xl text-gray-500 italic mb-8 font-light leading-relaxed">{product.description}</p>

                        <div className="flex flex-wrap items-center gap-6 md:gap-8 mb-10">
                            <div className="flex flex-col">
                                <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest mb-1">Price</span>
                                <div className="flex items-center gap-3">
                                    <p className="text-3xl md:text-4xl text-heritage-green font-bold">₹{product.price}</p>
                                    {product.salePrice && <p className="text-lg md:text-xl text-gray-300 line-through">₹{product.salePrice}</p>}
                                </div>
                            </div>
                            <div className="hidden sm:block h-10 w-px bg-gray-100 mx-2"></div>
                            <div className="flex flex-col">
                                <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest mb-1">Potency Rating</span>
                                <p className="text-base md:text-lg font-bold flex items-center gap-1">
                                    <span className="text-heritage-gold text-xl">★</span> {product.averageRating} <span className="text-gray-400 text-xs md:text-sm font-normal">({product.reviewCount} Reviews)</span>
                                </p>
                            </div>
                        </div>

                        {/* CTA Section */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-12 items-stretch">
                            {/* Quantity Selector */}
                            <div className="flex items-center gap-4 md:gap-5 bg-heritage-cream/40 rounded-xl md:rounded-2xl px-4 md:px-5 py-2 border border-heritage-gold/5 min-h-[56px]">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    disabled={quantity <= 1}
                                    className="w-8 h-8 flex items-center justify-center hover:text-heritage-gold disabled:opacity-20 transition text-heritage-green"
                                >
                                    -
                                </button>
                                <span className="w-8 text-center text-lg md:text-xl font-serif font-black text-heritage-brown">{quantity}</span>
                                <button
                                    onClick={() => setQuantity(Math.min(remainingStock, quantity + 1))}
                                    disabled={quantity >= remainingStock}
                                    className="w-8 h-8 flex items-center justify-center hover:text-heritage-gold disabled:opacity-20 transition text-heritage-green"
                                >
                                    +
                                </button>
                            </div>

                            <button
                                onClick={() => addToCart(product, quantity)}
                                disabled={remainingStock <= 0 || quantity > remainingStock}
                                className="flex-1 bg-heritage-green hover:bg-black text-white px-8 py-4 md:py-5 rounded-xl md:rounded-2xl font-bold flex items-center justify-center gap-3 transition shadow-xl shadow-heritage-green/20 disabled:opacity-50 disabled:cursor-not-allowed group min-h-[56px]"
                            >
                                <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition" />
                                <span className="text-sm md:text-base">
                                    {remainingStock > 0 ? 'Add to Ritual Bag' : (currentCartQty > 0 ? 'Limit Reached' : 'Join Waitlist')}
                                </span>
                            </button>

                            <button
                                onClick={() => toggleWishlist(product)}
                                className={`h-14 md:h-16 px-6 border-2 border-heritage-gold rounded-xl md:rounded-2xl flex items-center justify-center transition shadow-lg shrink-0 ${isInWishlist ? 'bg-heritage-gold text-white' : 'hover:bg-heritage-gold hover:text-white'}`}
                                aria-label="Toggle Wishlist"
                            >
                                <Heart className={`w-6 h-6 md:w-7 md:h-7 ${isInWishlist ? 'fill-current' : ''}`} />
                            </button>
                        </div>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-3 gap-4 md:gap-6 py-10 border-y border-gray-100 mb-12">
                            <Badge icon={ShieldCheck} text="Lab Tested" />
                            <Badge icon={Sparkles} text="100% Pure" />
                            <Badge icon={Wind} text="No Chemicals" />
                        </div>

                        {/* Expandable Sections */}
                        <div className="space-y-12">
                            <section>
                                <h3 className="font-serif text-2xl md:text-3xl text-heritage-green mb-6 flex items-center gap-3 italic">
                                    The Benefits
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                                    {product.benefits && product.benefits.map((benefit: string, i: number) => (
                                        <div key={i} className="flex gap-4 items-start bg-heritage-cream/30 p-5 rounded-xl md:rounded-2xl border border-heritage-gold/5">
                                            <div className="w-6 h-6 rounded-full bg-heritage-gold text-heritage-brown flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] font-bold">✓</div>
                                            <p className="text-gray-700 font-medium text-sm md:text-base leading-relaxed">{benefit}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Visual Usage Steps */}
                            {/* Usage and Ingredient sections removed or simplified if data not available */}

                            {/* Ingredients */}
                            <section>
                                <h3 className="font-serif text-2xl md:text-3xl text-heritage-green mb-6 italic">Pure Ayurvedic Ingredients</h3>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                    <div className="col-span-full flex flex-wrap gap-2 text-center">
                                        {product.ingredients && product.ingredients.map((ing: string, i: number) => (
                                            <span key={i} className="bg-heritage-cream/50 px-4 py-2 rounded-full text-[10px] font-extrabold text-heritage-brown uppercase tracking-widest">{ing}</span>
                                        ))}
                                    </div>
                                </div>
                            </section>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Story Teaser */}
            <section className="bg-heritage-green py-20 md:py-24 text-white overflow-hidden relative">
                <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                    <span className="text-heritage-gold font-bold text-[10px] md:text-xs tracking-[0.3em] mb-4 md:mb-6 block uppercase">THE HERITAGE PROMISE</span>
                    <h2 className="text-3xl md:text-5xl font-serif mb-8 italic leading-tight">"A legacy bottled with intention."</h2>
                    <p className="opacity-70 text-base md:text-lg font-light leading-relaxed mb-10 max-w-2xl mx-auto italic">
                        Our Amla oil is harvested during the full moon and sun-infused for 21 days in traditional ceramic pots to ensure every drop carries the vibration of healing.
                    </p>
                    <hr className="w-20 h-px bg-heritage-gold/20 mx-auto" />
                </div>
            </section>
        </div>
    );
}


function Badge({ icon: Icon, text }: { icon: any; text: string }) {
    return (
        <div className="flex flex-col items-center text-center gap-2">
            <div className="w-12 h-12 rounded-xl bg-heritage-cream flex items-center justify-center text-heritage-gold border border-heritage-gold/10">
                <Icon className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{text}</span>
        </div>
    );
}
