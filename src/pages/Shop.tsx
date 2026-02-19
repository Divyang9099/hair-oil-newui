import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import ProductCard from '@/components/product/ProductCard';
import { productsApi } from '@/features/products/api';
import { QUERY_KEYS } from '@/utils/constants';
import { ChevronDown, SlidersHorizontal, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Product } from '@/types';

import { useAdminStore } from '@/features/admin/store';
import { adminApi } from '@/features/admin/api';

export default function Shop() {
    const { isAdminAuthenticated } = useAdminStore();
    const [filter, setFilter] = useState('All');
    const [sortBy, setSortBy] = useState('featured');
    const [searchQuery, setSearchQuery] = useState('');
    const [priceRange, setPriceRange] = useState({ min: 0, max: 10000 });
    const [inStockOnly, setInStockOnly] = useState(false);
    const [showFilters, setShowFilters] = useState(false);

    const { data, isLoading } = useQuery({
        queryKey: [QUERY_KEYS.PRODUCTS, isAdminAuthenticated],
        queryFn: () => isAdminAuthenticated
            ? adminApi.getProducts({ adminView: true, limit: 100 })
            : productsApi.getAll({ limit: 100 })
    });

    const products: Product[] = data?.products || [];

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-screen text-heritage-green">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-heritage-gold"></div>
            </div>
        );
    }

    const categories = ['All', 'Sacred Rituals', 'Accessories', 'Bundles'];

    const filteredProducts = products
        .filter((p: Product) => {
            const matchesCategory = filter === 'All' || p.category === filter || (typeof p.category === 'object' && (p.category as any).name === filter);
            const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.description?.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesPrice = p.price >= priceRange.min && p.price <= priceRange.max;
            // Admin sees all stock status unless filtered. User sees active only (backend handles active filter for user).
            const matchesStock = isAdminAuthenticated ? (!inStockOnly || p.stock > 0) : p.stock > 0;
            return matchesCategory && matchesSearch && matchesPrice && matchesStock;
        })
        .sort((a: Product, b: Product) => {
            if (sortBy === 'price-low') return a.price - b.price;
            if (sortBy === 'price-high') return b.price - a.price;
            if (sortBy === 'rating') return (b.averageRating || 0) - (a.averageRating || 0);
            return 0;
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

                    <div className="w-full sm:w-auto flex flex-col sm:flex-row gap-4">
                        {/* Search Bar */}
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search rituals..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full sm:w-64 pl-4 pr-10 py-3 md:py-4 rounded-full border border-white bg-white text-xs font-bold tracking-wide uppercase text-heritage-green placeholder-gray-400 focus:border-heritage-gold focus:ring-1 focus:ring-heritage-gold outline-none shadow-sm"
                            />
                            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 rotate-[-90deg]" />
                        </div>

                        {/* Sort Dropdown */}
                        <div className="relative group w-full sm:w-auto">
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="appearance-none bg-white border border-white rounded-full px-8 md:px-10 py-3 md:py-4 pr-12 md:pr-16 text-[10px] md:text-xs font-bold uppercase tracking-widest text-heritage-green outline-none focus:border-heritage-gold cursor-pointer transition shadow-sm hover:shadow-md w-full sm:w-auto min-h-[44px]"
                            >
                                <option value="featured">Featured</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="rating">Top Rated</option>
                            </select>
                            <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-heritage-gold pointer-events-none" />
                        </div>

                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className={`px-4 py-3 md:py-4 rounded-full border bg-white ${showFilters ? 'border-heritage-gold text-heritage-gold' : 'border-white text-gray-400'} shadow-sm hover:shadow-md transition-all`}
                        >
                            <SlidersHorizontal className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Advanced Filters Panel */}
                <AnimatePresence>
                    {showFilters && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden mb-12"
                        >
                            <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-heritage-gold/10 flex flex-col md:flex-row gap-8 md:gap-16 items-start md:items-center">
                                {/* Price Range */}
                                <div className="space-y-3 w-full md:w-auto">
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">Price Range (₹)</span>
                                    <div className="flex items-center gap-3">
                                        <input
                                            type="number"
                                            value={priceRange.min}
                                            onChange={(e) => setPriceRange({ ...priceRange, min: Number(e.target.value) })}
                                            className="w-24 p-2 border rounded-lg text-sm bg-gray-50 text-heritage-brown focus:border-heritage-gold outline-none"
                                            placeholder="Min"
                                        />
                                        <span className="text-gray-300">-</span>
                                        <input
                                            type="number"
                                            value={priceRange.max}
                                            onChange={(e) => setPriceRange({ ...priceRange, max: Number(e.target.value) })}
                                            className="w-24 p-2 border rounded-lg text-sm bg-gray-50 text-heritage-brown focus:border-heritage-gold outline-none"
                                            placeholder="Max"
                                        />
                                    </div>
                                </div>

                                {/* Stock Status */}
                                <div className="space-y-3">
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">Availability</span>
                                    <label className="flex items-center gap-3 cursor-pointer group">
                                        <div className={`w-5 h-5 rounded border flex items-center justify-center transition ${inStockOnly ? 'bg-heritage-green border-heritage-green' : 'border-gray-300 group-hover:border-heritage-gold'}`}>
                                            {inStockOnly && <ChevronDown className="w-3 h-3 text-white" />}
                                        </div>
                                        <input
                                            type="checkbox"
                                            checked={inStockOnly}
                                            onChange={(e) => setInStockOnly(e.target.checked)}
                                            className="hidden"
                                        />
                                        <span className={`text-sm font-bold ${inStockOnly ? 'text-heritage-green' : 'text-gray-500'}`}>In Stock Only</span>
                                    </label>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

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

