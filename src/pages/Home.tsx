import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import ProductCard from '@/components/product/ProductCard';
import { productsApi } from '@/features/products/api';
import { QUERY_KEYS } from '@/utils/constants';

const heroImages = [
    "/169.png",
    "/hero2.png",
    "/hero 3.png",
];



export default function Home() {
    const [currentHeroIndex, setCurrentHeroIndex] = useState(0);

    const { data: featuredData } = useQuery({
        queryKey: [QUERY_KEYS.FEATURED_PRODUCTS],
        queryFn: productsApi.getFeatured
    });
    const displayProducts = featuredData?.products || [];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentHeroIndex((prev) => (prev + 1) % heroImages.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="min-h-screen">
            {/* HERO - FULL SCREEN (REVERTED) */}
            <section className="relative w-full h-[100vh] overflow-hidden bg-heritage-green">

                {/* 1. Full Screen Background Images */}
                <AnimatePresence mode="popLayout">
                    {heroImages.map((src, index) => (
                        index === currentHeroIndex && (
                            <motion.img
                                key={index}
                                src={src}
                                initial={{ opacity: 0, scale: 1.05 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.02 }}
                                transition={{ duration: 1.5, ease: "easeInOut" }}
                                className="absolute inset-0 w-full h-full object-cover object-top z-0"
                                alt="Shamata Ayurvedic Heritage Hair Oil"
                                loading="eager"
                            />
                        )
                    ))}
                </AnimatePresence>

                {/* 2. Dark Gradient Overlay (Visibility) */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#0a2f1c] via-[#0a2f1c]/60 to-transparent z-10 pointer-events-none"></div>

                {/* 3. Text Content Overlay */}
                <div className="absolute inset-0 z-20 flex flex-col justify-center pointer-events-none">
                    <div className="container mx-auto px-4 sm:px-6 w-full pl-6 md:pl-24">
                        <div className="max-w-3xl text-left pointer-events-auto">
                            <motion.span
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="inline-block bg-heritage-gold/30 text-heritage-cream px-4 py-1.5 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] backdrop-blur-md border border-white/20"
                            >
                                Since 2004
                            </motion.span>
                            <motion.h1
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif leading-tight md:leading-[1.1] mt-4 md:mt-6 drop-shadow-2xl text-white"
                            >
                                The Gift of <br className="hidden sm:block" />
                                <span className="text-heritage-gold italic font-script capitalize text-5xl sm:text-6xl md:text-8xl lg:text-9xl ml-0 md:ml-2 inline-block mt-2 md:mt-0">Ancient Wisdom</span>
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.6 }}
                                className="mt-5 md:mt-7 lg:mt-8 text-base md:text-lg lg:text-xl max-w-lg font-light drop-shadow-md text-gray-100/90 leading-relaxed"
                            >
                                Handcrafted with pure Amla and 7 secret Ayurvedic herbs. Infused under the sun for 21 days to reach peak potency.
                            </motion.p>
                            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mt-8 md:mt-10 lg:mt-12 pointer-events-auto">
                                <Link to="/shop" className="w-full sm:w-auto">
                                    <motion.button
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.8 }}
                                        className="w-full bg-heritage-gold text-heritage-brown font-bold px-8 md:px-10 py-3.5 md:py-4 lg:py-5 rounded-full text-sm md:text-base lg:text-lg hover:bg-white transition duration-300 shadow-2xl active:scale-95"
                                    >
                                        Shop the Ritual
                                    </motion.button>
                                </Link>
                                <Link to="/our-story" className="w-full sm:w-auto">
                                    <motion.button
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 1 }}
                                        className="w-full border-2 border-white/40 text-white backdrop-blur-sm font-bold px-8 md:px-10 py-3.5 md:py-4 lg:py-5 rounded-full text-sm md:text-base lg:text-lg hover:bg-white hover:text-heritage-green transition duration-300 active:scale-95"
                                    >
                                        Our Story
                                    </motion.button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

            </section>

            {/* PREMIUM INFINITE MARQUEE - FEATURES */}
            <section className="py-6 md:py-8 bg-heritage-green text-heritage-gold border-y border-heritage-gold/10 overflow-hidden relative">
                <div className="flex items-center whitespace-nowrap group">
                    {/* First set of content */}
                    <div className="flex items-center gap-12 md:gap-16 text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] md:tracking-[0.4em] animate-marquee group-hover:pause-animation">
                        <span>100% Cold Pressed</span>
                        <span className="opacity-30">•</span>
                        <span>No Synthetic Fragrance</span>
                        <span className="opacity-30">•</span>
                        <span>Authentic Ayurveda</span>
                        <span className="opacity-30">•</span>
                        <span>Dermatologically Tested</span>
                        <span className="opacity-30 mx-12 md:mx-16">•</span>

                        {/* Duplicate for seamless loop */}
                        <span>100% Cold Pressed</span>
                        <span className="opacity-30">•</span>
                        <span>No Synthetic Fragrance</span>
                        <span className="opacity-30">•</span>
                        <span>Authentic Ayurveda</span>
                        <span className="opacity-30">•</span>
                        <span>Dermatologically Tested</span>
                        <span className="opacity-30 mx-12 md:mx-16">•</span>
                    </div>

                    {/* Second set of content (duplicate for seamless infinite loop) */}
                    <div className="flex items-center gap-12 md:gap-16 text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] md:tracking-[0.4em] animate-marquee group-hover:pause-animation" aria-hidden="true">
                        <span>100% Cold Pressed</span>
                        <span className="opacity-30">•</span>
                        <span>No Synthetic Fragrance</span>
                        <span className="opacity-30">•</span>
                        <span>Authentic Ayurveda</span>
                        <span className="opacity-30">•</span>
                        <span>Dermatologically Tested</span>
                        <span className="opacity-30 mx-12 md:mx-16">•</span>

                        {/* Duplicate for seamless loop */}
                        <span>100% Cold Pressed</span>
                        <span className="opacity-30">•</span>
                        <span>No Synthetic Fragrance</span>
                        <span className="opacity-30">•</span>
                        <span>Authentic Ayurveda</span>
                        <span className="opacity-30">•</span>
                        <span>Dermatologically Tested</span>
                        <span className="opacity-30 mx-12 md:mx-16">•</span>
                    </div>
                </div>
            </section>

            {/* STORY SECTION - MODERN ORGANIC SPLIT */}
            <section className="relative flex flex-col lg:flex-row min-h-[90vh] lg:h-[90vh] overflow-hidden">

                {/* 1. Left Image (Immersive) */}
                <div className="w-full lg:w-[45%] h-[50vh] lg:h-full relative z-0">
                    <img
                        src="/ingrediants.png"
                        className="w-full h-full object-cover"
                        alt="Ayurvedic Ingredients"
                    />
                    {/* Mobile Fade Overlay */}
                    <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#FDFBF7] to-transparent lg:hidden"></div>
                </div>

                {/* 2. Right Content (Clean & Elegant) */}
                <div className="w-full lg:w-[55%] bg-[#FDFBF7] flex flex-col justify-center px-8 py-16 lg:px-24 lg:py-0 relative z-10 text-center lg:text-left">

                    {/* SVG Curve Divider (Desktop Only) */}
                    <svg
                        className="absolute top-0 bottom-0 -left-24 w-28 h-full text-[#FDFBF7] hidden lg:block z-10"
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                    >
                        {/* Smooth concave curve */}
                        <path d="M100 0 C 20 0 20 100 100 100 Z" fill="currentColor" />
                    </svg>

                    {/* Content Group */}
                    <div className="relative z-20 max-w-xl mx-auto lg:mx-0">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="text-heritage-gold font-bold uppercase tracking-[0.3em] text-[10px] md:text-xs mb-4 block">
                                Our Legacy
                            </span>
                            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-heritage-green mb-8 leading-tight">
                                Bottling Nature's <br />
                                <span className="italic">Purity</span>
                            </h2>
                            <div className="space-y-6 text-gray-600 leading-relaxed font-light text-lg">
                                <p>
                                    "Started in a sun-lit kitchen, our oil is a testament to the power of slow living. We use no machines, only hands that care."
                                </p>
                                <p>
                                    Every single drop of Heritage Hair Oil is a result of a 21-day solar infusion process. We source our Amla from wild-growth forests and our herbs from local farmers.
                                </p>
                            </div>

                            <div className="mt-10">
                                <Link to="/our-story">
                                    <Button size="xl" className="w-full sm:w-auto bg-heritage-green text-white rounded-full px-12 py-4 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                                        Learn More
                                    </Button>
                                </Link>
                            </div>
                        </motion.div>
                    </div>

                </div>
            </section>

            {/* PRODUCT GRID */}
            <section className="py-20 md:py-24 bg-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 md:w-96 h-64 md:h-96 bg-heritage-gold/5 rounded-full blur-3xl -mr-32 -mt-32 md:-mr-48 md:-mt-48"></div>
                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center mb-16 md:mb-20">
                        <span className="text-heritage-gold font-bold uppercase tracking-[0.4em] text-[10px] md:text-xs">The Apothecary</span>
                        <h2 className="text-4xl md:text-5xl font-serif text-heritage-green mt-4 lowercase italic">best sellers</h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                        {displayProducts.map(product => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>

                    <div className="text-center mt-16 md:mt-20">
                        <Link to="/shop" className="group inline-block text-heritage-green font-bold text-xs md:text-sm tracking-widest uppercase border-b-2 border-heritage-gold pb-2 hover:text-heritage-gold transition-all">
                            Explore Full Inventory <span className="inline-block group-hover:translate-x-2 transition">&rarr;</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* TESTIMONIAL / TRUST SECTION */}
            <section className="py-20 md:py-28 bg-heritage-brown text-white relative flex items-center justify-center min-h-[500px]">
                <img src="/Gemini_Generated_Image_gjbbe9gjbbe9gjbb.png" className="absolute inset-0 w-full h-full object-cover opacity-10 mix-blend-overlay" alt="Testimonial background" />
                <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
                    <div className="text-heritage-gold mb-6 md:mb-10 flex justify-center gap-1">
                        {[1, 2, 3, 4, 5].map(i => <span key={i} className="text-xl md:text-2xl shadow-accent">★</span>)}
                    </div>
                    <h3 className="text-2xl sm:text-3xl md:text-5xl font-serif italic mb-8 md:mb-12 leading-[1.4] text-heritage-cream px-2">
                        "My hair feels thicker and twice as long in just 3 months. This is exactly what my grandmother used to make, but with a refined elegance that fits my modern life."
                    </h3>
                    <div className="flex flex-col items-center gap-4">
                        <div className="h-px w-12 bg-heritage-gold/50"></div>
                        <p className="uppercase tracking-[0.3em] font-bold text-[10px] md:text-xs text-heritage-gold">Priya S., Ahmedabad</p>
                    </div>
                </div>
            </section>
        </div>
    );
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    size?: "md" | "xl";
}

function Button({ children, className, size = "md", ...props }: ButtonProps) {
    const sizeClasses = {
        md: "px-6 py-3 text-sm md:text-base",
        xl: "px-10 md:px-12 py-4 md:py-5 text-base md:text-lg"
    };
    return (
        <button className={`font-bold transition duration-300 hover:opacity-90 active:scale-[0.98] shadow-lg ${sizeClasses[size]} ${className}`} {...props}>
            {children}
        </button>
    );
}

