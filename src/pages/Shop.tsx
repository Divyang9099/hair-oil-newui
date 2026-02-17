import { useState } from 'react';
import ProductCard from '@/components/product/ProductCard';
import { mockProduct } from '@/lib/mockData';
import { Product } from '@/types';
import { ChevronDown, SlidersHorizontal, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const products: Product[] = [
    {
        ...mockProduct,
        _id: '1',
        name: 'Heritage Amla Hair Oil',
    },
    {
        ...mockProduct,
        _id: '2',
        name: 'The Ritual Duo (2 Pack)',
        slug: 'heritage-amla-hair-oil-2-pack',
        price: 1699,
        salePrice: 1499,
        isBestSeller: true,
        images: [{ ...mockProduct.images[0], url: '/Gemini_Generated_Image_qzf1slqzf1slqzf1.png' }]
    },
    {
        ...mockProduct,
        _id: '3',
        name: 'Sacred Scalp massager',
        slug: 'heritage-scalp-massager',
        category: 'Accessories',
        price: 499,
        salePrice: undefined,
        isBestSeller: false,
        images: [{ url: '/Gemini_Generated_Image_2gn4mi2gn4mi2gn4.png', alt: 'Scalp Ritual', isPrimary: true }]
    },
    {
        ...mockProduct,
        _id: '4',
        name: 'Forest Apothecary Bundle',
        slug: 'complete-hair-care-kit',
        category: 'Bundles',
        price: 2499,
        salePrice: 2199,
        isBestSeller: true,
        images: [{ url: '/Gemini_Generated_Image_eiqhpneiqhpneiqh.png', alt: 'Full Kit', isPrimary: true }]
    }
];

export default function Shop() {
    const [filter, setFilter] = useState('All');
    const [sortBy, setSortBy] = useState('featured');

    const categories = ['All', 'Sacred Rituals', 'Accessories', 'Bundles'];

    const filteredProducts = products
        .filter(p => filter === 'All' || p.category === filter)
        .sort((a, b) => {
            if (sortBy === 'price-low') return a.price - b.price;
            if (sortBy === 'price-high') return b.price - a.price;
            if (sortBy === 'rating') return b.averageRating - a.averageRating;
            return 0; // Default featured
        });

    return (
        <div className="min-h-screen bg-heritage-cream/10 pb-16 md:pb-24">
            {/* Header */}
            <header className="relative h-[30vh] md:h-[40vh] flex items-center overflow-hidden">
                <img src="/Gemini_Generated_Image_qzf1slqzf1slqzf1.png" className="absolute inset-0 w-full h-full object-cover" alt="Shop header" />
                <div className="absolute inset-0 bg-heritage-green/60 backdrop-blur-sm"></div>
                <div className="container mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="max-w-4xl mx-auto"
                    >
                        <span className="text-heritage-gold font-bold tracking-[0.3em] md:tracking-[0.4em] text-[10px] md:text-xs uppercase mb-3 md:mb-4 block">
                            Authentic Ayurveda
                        </span>
                        <h1 className="text-4xl md:text-7xl font-serif text-white mb-4 md:mb-6 leading-tight">
                            The Apothecary
                        </h1>
                        <p className="text-heritage-cream/80 max-w-2xl mx-auto italic font-light text-sm md:text-lg px-4">
                            "Every bottle is a small-batch treasure, handcrafted with wild-harvested herbs and 20 years of family tradition."
                        </p>
                    </motion.div>
                </div>
            </header>

            <div className="container mx-auto px-6 py-10 md:py-12">
                {/* Filters & Sorting Toolbar */}
                <div className="flex flex-col lg:flex-row justify-between items-center gap-8 mb-12 md:mb-20">
                    <div className="flex flex-wrap justify-center gap-3 md:gap-4 overflow-x-auto pb-2 md:pb-0 max-w-full">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-6 md:px-10 py-3 md:py-4 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all duration-300 border whitespace-nowrap min-h-[44px] ${filter === cat
                                    ? 'bg-heritage-green text-white border-heritage-green shadow-xl shadow-heritage-green/20'
                                    : 'bg-white text-gray-400 border-white hover:border-heritage-gold/30 hover:text-heritage-gold'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="w-full sm:w-auto flex items-center justify-center gap-6">
                        <div className="relative group w-full sm:w-auto">
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="appearance-none bg-white border border-white rounded-full px-8 md:px-10 py-3 md:py-4 pr-12 md:pr-16 text-[10px] md:text-xs font-bold uppercase tracking-widest text-heritage-green outline-none focus:border-heritage-gold cursor-pointer transition shadow-sm hover:shadow-md w-full sm:w-72 min-h-[44px]"
                            >
                                <option value="featured">Featured Order</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="rating">Top Rated Potency</option>
                            </select>
                            <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-heritage-gold pointer-events-none" />
                        </div>
                    </div>
                </div>

                {/* Status bar */}
                <div className="mb-8 md:mb-12 flex justify-between items-center text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 border-b border-heritage-gold/10 pb-4 md:pb-6">
                    <p>Revealing <span className="text-heritage-green font-black">{filteredProducts.length}</span> sacred products</p>
                    <div className="flex items-center gap-2">
                        <Info className="w-3 h-3 text-heritage-gold" />
                        <span className="hidden sm:block">Small-batch production ensures peak potency</span>
                    </div>
                </div>

                {/* Product Grid */}
                {filteredProducts.length > 0 ? (
                    <motion.div
                        layout
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-16"
                    >
                        <AnimatePresence mode="popLayout">
                            {filteredProducts.map(product => (
                                <motion.div
                                    key={product._id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.4 }}
                                >
                                    <ProductCard product={product} />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                ) : (
                    <div className="py-20 md:py-32 text-center">
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-heritage-gold/5 rounded-full flex items-center justify-center mx-auto mb-8 md:mb-10">
                            <SlidersHorizontal className="w-6 h-6 md:w-8 md:h-8 text-heritage-gold/40" />
                        </div>
                        <h3 className="text-2xl md:text-3xl font-serif text-heritage-green italic mb-6 md:mb-8 lowercase px-4">the herbs aren't ready for this category yet...</h3>
                        <button
                            onClick={() => setFilter('All')}
                            className="bg-heritage-green text-white px-10 md:px-12 py-4 md:py-5 rounded-full font-bold uppercase tracking-widest hover:bg-black transition text-xs md:text-sm"
                        >
                            Return to full collection
                        </button>
                    </div>
                )}
            </div>

            {/* Bottom Trust Section */}
            <section className="container mx-auto px-6 mt-16 md:mt-32">
                <div className="bg-heritage-brown p-10 md:p-20 rounded-3xl md:rounded-[4rem] text-center text-white relative overflow-hidden shadow-2xl">
                    <img src="/Gemini_Generated_Image_eiqhpneiqhpneiqh.png" className="absolute inset-0 w-full h-full object-cover opacity-10 mix-blend-overlay" alt="Pledge Background" />
                    <div className="relative z-10 max-w-3xl mx-auto">
                        <span className="text-heritage-gold font-bold tracking-[0.3em] md:tracking-[0.4em] text-[9px] md:text-[10px] uppercase mb-6 md:mb-8 block">The Heritage Pledge</span>
                        <h2 className="text-2xl md:text-5xl font-serif mb-8 md:mb-10 italic leading-snug md:leading-tight text-heritage-cream">
                            "Every purchase supports the organic farmers of Gujarat and the preservation of ancient Ayurvedic forest wisdom."
                        </h2>
                        <div className="w-12 md:w-16 h-px bg-heritage-gold/30 mx-auto"></div>
                    </div>
                </div>
            </section>
        </div>
    );
}

