import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '@/components/product/ProductCard';
import { mockProduct } from '@/lib/mockData';

const heroImages = [
    "/Gemini_Generated_Image_hmsru1hmsru1hmsr.png",
    "/Gemini_Generated_Image_rwjc18rwjc18rwjc.png",
    "/Gemini_Generated_Image_7zh3c27zh3c27zh3.png",
];

const storyImages = [
    "/Gemini_Generated_Image_eiqhpneiqhpneiqh.png",
    "/Gemini_Generated_Image_2gn4mi2gn4mi2gn4.png",
    "/Gemini_Generated_Image_j4qz7pj4qz7pj4qz.png",
];

export default function Home() {
    const [currentHeroIndex, setCurrentHeroIndex] = useState(0);

    const featuredProducts = [
        {
            ...mockProduct,
            _id: '1',
            name: 'Original Heritage Oil',
            images: [{ ...mockProduct.images[0], url: '/Gemini_Generated_Image_qzf1slqzf1slqzf1.png' }]
        },
        {
            ...mockProduct,
            _id: '2',
            name: 'Heritage Ritual Bundle',
            price: 1599,
            isBestSeller: true,
            images: [{ ...mockProduct.images[0], url: '/Gemini_Generated_Image_eiqhpneiqhpneiqh.png' }]
        },
        {
            ...mockProduct,
            _id: '3',
            name: 'Scalp Revitalizer',
            price: 499,
            category: 'Accessories',
            images: [{ ...mockProduct.images[0], url: '/Gemini_Generated_Image_2gn4mi2gn4mi2gn4.png' }]
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentHeroIndex((prev) => (prev + 1) % heroImages.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="min-h-screen">
            {/* HERO */}
            <section className="h-[85vh] md:h-[90vh] flex items-center text-white relative overflow-hidden">
                <AnimatePresence mode="popLayout">
                    <motion.img
                        key={currentHeroIndex}
                        src={heroImages[currentHeroIndex]}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        className="absolute inset-0 w-full h-full object-cover"
                        alt="Heritage Hair Oil Hero"
                    />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60 md:bg-gradient-to-r md:from-black/70 md:to-transparent z-0"></div>

                <div className="container mx-auto px-6 z-10 relative">
                    <div className="max-w-3xl text-center md:text-left mx-auto md:mx-0">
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
                            className="text-4xl sm:text-5xl md:text-8xl font-serif leading-tight md:leading-[1.1] mt-6 drop-shadow-2xl"
                        >
                            The Gift of <br className="hidden sm:block" />
                            <span className="text-heritage-gold italic font-script capitalize text-5xl sm:text-6xl md:text-9xl ml-0 md:ml-2 inline-block mt-2 md:mt-0">Ancient Wisdom</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="mt-6 md:mt-8 text-base md:text-xl max-w-lg mx-auto md:mx-0 font-light drop-shadow-md text-gray-100/90 leading-relaxed"
                        >
                            Handcrafted with pure Amla and 7 secret Ayurvedic herbs. Infused under the sun for 21 days to reach peak potency.
                        </motion.p>
                        <div className="flex flex-col sm:flex-row gap-4 mt-10 md:mt-12">
                            <Link to="/shop" className="w-full sm:w-auto">
                                <motion.button
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.8 }}
                                    className="w-full bg-heritage-gold text-heritage-brown font-bold px-10 py-4 md:py-5 rounded-full text-base md:text-lg hover:bg-white transition duration-300 shadow-2xl active:scale-95"
                                >
                                    Shop the Ritual
                                </motion.button>
                            </Link>
                            <Link to="/our-story" className="w-full sm:w-auto">
                                <motion.button
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 1 }}
                                    className="w-full border-2 border-white/40 text-white backdrop-blur-sm font-bold px-10 py-4 md:py-5 rounded-full text-base md:text-lg hover:bg-white hover:text-heritage-green transition duration-300 active:scale-95"
                                >
                                    Our Story
                                </motion.button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* QUICK FEATURES - SCROLLABLE ON MOBILE */}
            <section className="py-6 md:py-8 bg-heritage-green text-heritage-gold/70 border-y border-heritage-gold/10 overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="flex justify-between items-center gap-12 whitespace-nowrap animate-marquee">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex gap-16 md:gap-24 text-[10px] md:text-xs font-bold uppercase tracking-[0.3em]">
                                <span>100% Cold Pressed</span>
                                <span className="opacity-30">•</span>
                                <span>No Synthetic Fragrance</span>
                                <span className="opacity-30">•</span>
                                <span>Authentic Ayurveda</span>
                                <span className="opacity-30">•</span>
                                <span>Dermatologically Tested</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* STORY SECTION */}
            <section className="py-20 md:py-32 bg-heritage-cream/30">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row gap-16 md:gap-20 items-center">
                        <div className="w-full lg:w-1/2 relative order-2 lg:order-1">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                className="grid grid-cols-2 gap-4 md:gap-6"
                            >
                                <img src={storyImages[0]} className="rounded-2xl md:rounded-3xl shadow-xl mt-8 md:mt-12" alt="Herbs" />
                                <img src={storyImages[1]} className="rounded-2xl md:rounded-3xl shadow-xl" alt="Making process" />
                                <div className="col-span-2 relative mt-[-1rem] md:mt-[-2rem]">
                                    <img src={storyImages[2]} className="rounded-[1.5rem] md:rounded-[2.5rem] shadow-2xl aspect-video object-cover ring-4 md:ring-8 ring-white" alt="Family heritage" />
                                    <div className="absolute -bottom-4 -right-2 md:-bottom-6 md:-right-6 bg-heritage-green text-white p-5 md:p-8 rounded-xl md:rounded-2xl shadow-xl max-w-[140px] md:max-w-[180px]">
                                        <p className="font-script text-2xl md:text-3xl text-heritage-gold mb-0 md:mb-1">20+</p>
                                        <p className="text-[8px] md:text-[10px] uppercase font-bold tracking-widest leading-tight">Years of Pure Heritage</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                        <div className="w-full lg:w-1/2 text-center lg:text-left order-1 lg:order-2">
                            <span className="text-heritage-gold font-bold uppercase tracking-[0.4em] text-[10px] md:text-xs">Our Legacy</span>
                            <h2 className="text-4xl sm:text-5xl md:text-7xl font-serif text-heritage-green mt-4 mb-6 md:mb-10 leading-tight">
                                Bottling Nature's <br />
                                <span className="italic">Purest Vibration</span>
                            </h2>
                            <div className="space-y-6 text-gray-700 leading-relaxed font-light">
                                <p className="text-lg md:text-xl italic text-gray-500">
                                    "Started in a sun-lit kitchen, our oil is a testament to the power of slow living. We use no machines, only hands that care."
                                </p>
                                <p className="text-base md:text-lg">
                                    Every single drop of Heritage Hair Oil is a result of a 21-day solar infusion process. We source our Amla from wild-growth forests and our herbs from local farmers who still believe in the magic of the soil.
                                </p>
                            </div>
                            <div className="mt-10 md:mt-12">
                                <Link to="/our-story">
                                    <Button size="xl" className="w-full sm:w-auto bg-heritage-green text-white rounded-full px-10 md:px-12 py-5 md:py-8 group">
                                        Discover the Secret <motion.span className="inline-block ml-2 group-hover:translate-x-1 transition">&rarr;</motion.span>
                                    </Button>
                                </Link>
                            </div>
                        </div>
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
                        {featuredProducts.map(product => (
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

