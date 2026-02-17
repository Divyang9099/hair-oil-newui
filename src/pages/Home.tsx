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
            <section className="h-[90vh] flex items-center text-white relative overflow-hidden">
                <AnimatePresence mode="popLayout">
                    <motion.img
                        key={currentHeroIndex}
                        src={heroImages[currentHeroIndex]}
                        initial={{ opacity: 0, scale: 1.15 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        className="absolute inset-0 w-full h-full object-cover"
                        alt="Heritage Hair Oil Hero"
                    />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent z-0"></div>

                <div className="container mx-auto px-6 z-10 relative">
                    <div className="max-w-3xl">
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-heritage-gold/20 text-heritage-gold px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest backdrop-blur-sm"
                        >
                            Since 2004
                        </motion.span>
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-6xl md:text-8xl font-serif leading-[1.1] mt-6 drop-shadow-2xl"
                        >
                            The Gift of <br />
                            <span className="text-heritage-gold italic font-script capitalize text-7xl md:text-9xl ml-2">Ancient Wisdom</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="mt-8 text-xl max-w-lg font-light drop-shadow-md text-gray-200"
                        >
                            Handcrafted with pure Amla and 7 secret Ayurvedic herbs. Infused under the sun for 21 days to reach peak potency.
                        </motion.p>
                        <div className="flex gap-4 mt-12">
                            <Link to="/shop">
                                <motion.button
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.8 }}
                                    className="bg-heritage-gold text-heritage-brown font-bold px-12 py-5 rounded-full text-lg hover:scale-105 transition duration-300 shadow-2xl shadow-heritage-gold/20"
                                >
                                    Shop the Ritual
                                </motion.button>
                            </Link>
                            <Link to="/our-story">
                                <motion.button
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 1 }}
                                    className="border-2 border-white/30 text-white backdrop-blur-sm font-bold px-12 py-5 rounded-full text-lg hover:bg-white hover:text-heritage-green transition duration-300"
                                >
                                    Our Story
                                </motion.button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* QUICK FEATURES */}
            <section className="py-8 bg-heritage-green text-heritage-gold/60 border-y border-heritage-gold/10">
                <div className="container mx-auto px-6 overflow-hidden">
                    <div className="flex justify-between items-center gap-8 whitespace-nowrap animate-marquee">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="flex gap-12 text-xs font-bold uppercase tracking-[0.3em]">
                                <span>100% Cold Pressed</span>
                                <span>•</span>
                                <span>No Synthetic Fragrance</span>
                                <span>•</span>
                                <span>Authentic Ayurveda</span>
                                <span>•</span>
                                <span>Dermatologically Tested</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* STORY SECTION */}
            <section className="py-32 bg-heritage-cream/30">
                <div className="container mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div className="relative">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                className="grid grid-cols-2 gap-6"
                            >
                                <img src={storyImages[0]} className="rounded-3xl shadow-2xl mt-12 hover:scale-[1.02] transition duration-500" alt="Herbs" />
                                <img src={storyImages[1]} className="rounded-3xl shadow-2xl hover:scale-[1.02] transition duration-500" alt="Making process" />
                                <div className="col-span-2 relative mt-[-2rem]">
                                    <img src={storyImages[2]} className="rounded-[2.5rem] shadow-2xl aspect-video object-cover ring-8 ring-white" alt="Family heritage" />
                                    <div className="absolute -bottom-6 -right-6 bg-heritage-green text-white p-8 rounded-2xl shadow-xl max-w-[180px]">
                                        <p className="font-script text-3xl text-heritage-gold mb-1">20+</p>
                                        <p className="text-[10px] uppercase font-bold tracking-widest leading-tight">Years of Pure Heritage</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                        <div className="text-center lg:text-left">
                            <span className="text-heritage-gold font-bold uppercase tracking-[0.4em] text-xs">Our Legacy</span>
                            <h2 className="text-5xl md:text-7xl font-serif text-heritage-green mt-6 mb-10 leading-tight">Bottling Nature's <br /><span className="italic">Purest Vibration</span></h2>
                            <p className="text-xl text-gray-600 leading-relaxed mb-8 font-light italic">
                                "Started in a sun-lit kitchen in Ahmedabad, our oil is a testament to the power of slow living. We use no machines, only hands that care, and hearts that remember the old ways."
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed mb-12">
                                Every single drop of Heritage Hair Oil is a result of a 21-day solar infusion process. We source our Amla from wild-growth forests and our herbs from local farmers who still believe in the magic of the soil.
                            </p>
                            <Link to="/our-story">
                                <Button size="xl" className="bg-heritage-green text-white rounded-full px-12 py-8 group">
                                    Discover the Secret <motion.span className="inline-block ml-2 group-hover:translate-x-1 transition">&rarr;</motion.span>
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* PRODUCT GRID */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-heritage-gold/5 rounded-full blur-3xl -mr-48 -mt-48"></div>
                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center mb-20">
                        <span className="text-heritage-gold font-bold uppercase tracking-[0.4em] text-xs">The Apothecary</span>
                        <h2 className="text-5xl font-serif text-heritage-green mt-4 lowercase italic">best sellers</h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
                        {featuredProducts.map(product => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>

                    <div className="text-center mt-20">
                        <Link to="/shop" className="group text-heritage-green font-bold text-sm tracking-widest uppercase border-b-2 border-heritage-gold pb-2 hover:text-heritage-gold transition-all">
                            Explore Full Inventory <span className="inline-block group-hover:translate-x-2 transition">&rarr;</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* TESTIMONIAL / TRUST SECTION */}
            <section className="py-24 bg-heritage-brown text-white relative">
                <img src="/Gemini_Generated_Image_gjbbe9gjbbe9gjbb.png" className="absolute inset-0 w-full h-full object-cover opacity-10 mix-blend-overlay" />
                <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
                    <div className="text-heritage-gold mb-8 flex justify-center gap-1">
                        {[1, 2, 3, 4, 5].map(i => <span key={i} className="text-2xl">★</span>)}
                    </div>
                    <h3 className="text-3xl md:text-5xl font-serif italic mb-10 leading-snug text-heritage-cream">
                        "My hair feels thicker and twice as long in just 3 months. This is exactly what my grandmother used to make, but with a refined elegance that fits my modern life."
                    </h3>
                    <p className="uppercase tracking-[0.3em] font-bold text-sm text-heritage-gold">— Priya S., Ahmedabad</p>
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
        md: "px-6 py-3",
        xl: "px-12 py-5 text-lg"
    };
    return (
        <button className={`font-semibold transition duration-300 hover:scale-105 active:scale-95 shadow-xl ${sizeClasses[size]} ${className}`} {...props}>
            {children}
        </button>
    );
}
