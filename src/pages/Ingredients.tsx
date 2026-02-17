import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ingredients = [
    {
        name: 'Amla (Indian Gooseberry)',
        role: 'THE PILLAR OF VITALITY',
        description: 'Nature’s richest source of Vitamin C. It awakens dormant follicles, strengthens hair from the root, prevents premature greying, and restores your hair’s natural thickness and heritage shine.',
        image: '/ingredents/Gemini_Generated_Image_fr4gsbfr4gsbfr4g.png',
        check: '✓ ORGANIC CERTIFIED'
    },
    {
        name: 'Bhringraj (Eclipta Alba)',
        role: 'THE KING OF HAIR',
        description: 'Revered in Ayurveda as the “King of Hair,” Bhringraj stimulates rapid hair growth, reduces thinning, and revitalizes weak follicles — bringing life back to tired, lifeless strands.',
        image: '/ingredents/Gemini_Generated_Image_i01ridi01ridi01r.png',
        check: '✓ TRADITIONALLY SOURCED'
    },
    {
        name: 'Brahmi (Gotu Kola)',
        role: 'THE SCALP CALMER',
        description: 'A powerful rejuvenating herb that improves scalp circulation, reduces stress-induced hair fall, and strengthens roots while promoting thicker, healthier hair growth.',
        image: '/ingredents/Gemini_Generated_Image_tgkry7tgkry7tgkr (1).png',
        check: '✓ AYURVEDICALLY CURATED'
    },
    {
        name: 'Cold Pressed Coconut Oil',
        role: 'THE NOURISHING BASE',
        description: 'Cold-extracted to preserve its purity, this deeply penetrating oil hydrates the scalp, repairs damage, and locks in moisture — forming the perfect foundation for herbal infusion.',
        image: '/ingredents/Gemini_Generated_Image_i7l0sfi7l0sfi7l0.png',
        check: '✓ COLD PRESSED & PURE'
    },
    {
        name: 'Neem',
        role: 'THE SCALP PURIFIER',
        description: 'A natural antibacterial powerhouse that detoxifies the scalp, fights dandruff, and protects against irritation — creating a clean, balanced environment for healthy hair growth.',
        image: '/ingredents/Gemini_Generated_Image_uejpdkuejpdkuejp.png',
        check: '✓ NATURALLY ANTISEPTIC'
    },
    {
        name: 'Hibiscus',
        role: 'THE SHINE ENHANCER',
        description: 'Rich in amino acids and antioxidants, Hibiscus strengthens strands, boosts elasticity, and restores a soft, glossy finish to dull and damaged hair.',
        image: '/ingredents/Gemini_Generated_Image_8kiuvh8kiuvh8kiu.png',
        check: '✓ FLOWER EXTRACT INFUSED'
    },
    {
        name: 'Fenugreek (Methi)',
        role: 'THE ROOT STRENGTHENER',
        description: 'Packed with plant proteins and nicotinic acid, Fenugreek fortifies hair roots, reduces breakage, and enhances overall hair density and texture.',
        image: '/ingredents/Gemini_Generated_Image_tuipjotuipjotuip.png',
        check: '✓ PROTEIN RICH HERB'
    },
    {
        name: 'Ashwagandha',
        role: 'THE STRESS DEFENDER',
        description: 'An adaptogenic herb that combats stress-related hair fall by improving scalp circulation and restoring balance to weakened follicles.',
        image: '/ingredents/Gemini_Generated_Image_hxhig0hxhig0hxhi.png',
        check: '✓ HOLISTICALLY SOURCED'
    },
    {
        name: 'Aloe Vera',
        role: 'THE HYDRATION BOOSTER',
        description: 'Deeply soothing and intensely hydrating, Aloe Vera calms irritation, reduces dandruff, and promotes smooth, manageable, naturally radiant hair.',
        image: '/ingredents/Gemini_Generated_Image_ve8d4hve8d4hve8d.png',
        check: '✓ FRESH GEL INFUSED'
    },
    {
        name: 'Curry Leaves',
        role: 'THE MELANIN PROTECTOR',
        description: 'Loaded with antioxidants and beta-carotene, Curry Leaves help delay premature greying while strengthening roots and improving hair resilience.',
        image: '/ingredents/Gemini_Generated_Image_1zi8vv1zi8vv1zi8.png',
        check: '✓ TRADITIONAL HERBAL BLEND'
    },
    {
        name: 'Jatamansi',
        role: 'THE ROOT REVITALIZER',
        description: 'A rare Ayurvedic botanical known to stimulate hair growth, reduce thinning, and nourish the scalp while restoring natural strength and vitality.',
        image: '/ingredents/Gemini_Generated_Image_a2w49ka2w49ka2w4.png',
        check: '✓ AUTHENTIC HIMALAYAN HERB'
    }
];

export default function Ingredients() {
    return (
        <div className="min-h-screen bg-heritage-cream/10">
            {/* Hero */}
            <section className="relative h-[50vh] md:h-[60vh] flex items-center overflow-hidden">
                <img
                    src="/Gemini_Generated_Image_7zh3c27zh3c27zh3.png"
                    className="absolute inset-0 w-full h-full object-cover"
                    alt="Ayurvedic Forest"
                />
                <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px]"></div>
                <div className="container mx-auto px-6 relative z-10 text-center text-white">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="max-w-4xl mx-auto"
                    >
                        <span className="text-heritage-gold font-bold tracking-[0.3em] md:tracking-[0.4em] text-[10px] md:text-xs uppercase mb-4 block">
                            Raw • Potent • Pure
                        </span>
                        <h1 className="text-4xl sm:text-6xl md:text-8xl font-serif mt-4 mb-6 md:mb-8 drop-shadow-2xl leading-tight">
                            The Harvest of <br /><span className="italic">Ahmedabad</span>
                        </h1>
                        <div className="w-16 md:w-24 h-px bg-heritage-gold mx-auto mb-6 md:mb-8 opacity-50"></div>
                        <p className="text-lg md:text-2xl font-light max-w-2xl mx-auto italic text-gray-200 px-4 leading-relaxed">
                            "If it's not found in nature, it's not found in our bottles. We respect the vibration of every leaf."
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Ingredients Grid */}
            <section className="py-20 md:py-32 overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="space-y-24 md:space-y-32">
                        {ingredients.map((ing, i) => (
                            <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 md:gap-20 items-center`}>
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    className="w-full lg:w-1/2 relative group"
                                >
                                    <div className="absolute -inset-4 bg-heritage-gold/10 rounded-3xl md:rounded-[3rem] blur-2xl group-hover:bg-heritage-gold/20 transition duration-700"></div>
                                    <div className="relative aspect-[4/5] sm:aspect-video lg:aspect-[4/5] overflow-hidden rounded-3xl md:rounded-[3rem] shadow-2xl border border-white/50">
                                        <img
                                            src={ing.image}
                                            alt={ing.name}
                                            className="w-full h-full object-cover transition duration-1000 group-hover:scale-110"
                                        />
                                    </div>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 }}
                                    className="w-full lg:w-1/2 text-center lg:text-left space-y-4 md:space-y-6"
                                >
                                    <span className="text-heritage-gold font-bold tracking-[0.2em] md:tracking-[0.3em] uppercase text-[9px] md:text-xs block">{ing.role}</span>
                                    <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif text-heritage-green leading-tight">{ing.name}</h3>
                                    <p className="text-gray-600 leading-relaxed text-base md:text-xl font-light italic">
                                        {ing.description}
                                    </p>
                                    <div className="flex justify-center lg:justify-start gap-4 pt-4">
                                        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-heritage-gold/30 flex items-center justify-center text-heritage-gold shrink-0">
                                            ✓
                                        </div>
                                        <p className="text-[10px] md:text-xs font-bold text-heritage-green uppercase tracking-[0.2em] flex items-center">{ing.check}</p>
                                    </div>
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Preparation Ritual */}
            <section className="py-20 md:py-32 bg-heritage-green text-white relative min-h-[600px] md:h-[80vh] flex items-center overflow-hidden capitalize">
                <img src="/Gemini_Generated_Image_eiqhpneiqhpneiqh.png" className="absolute inset-0 w-full h-full object-cover opacity-20" alt="Preparation ritual" />
                <div className="container mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="max-w-4xl mx-auto"
                    >
                        <h2 className="text-4xl md:text-7xl font-serif text-heritage-gold mb-8 md:mb-10 italic">The 21-Day Maceration</h2>
                        <p className="text-lg md:text-2xl font-light leading-relaxed mb-12 opacity-90 text-heritage-cream px-2">
                            We don't use boilers or electrical vats. Our oil is mixed by hand in massive clay pots and left in the Ahmedabad sunlight for three full weeks. This slow-energy transfer allows the herbs to release their essence at a molecular level that high-heat processes simply destroy.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 md:gap-12 max-w-2xl mx-auto">
                            <div className="text-center group">
                                <p className="text-3xl md:text-4xl font-serif text-heritage-gold group-hover:scale-110 transition-transform">Sun</p>
                                <p className="text-[9px] md:text-[10px] uppercase font-bold tracking-[0.3em] mt-3 opacity-60">Active Infusion</p>
                            </div>
                            <div className="text-center group">
                                <p className="text-3xl md:text-4xl font-serif text-heritage-gold group-hover:scale-110 transition-transform">Clay</p>
                                <p className="text-[9px] md:text-[10px] uppercase font-bold tracking-[0.3em] mt-3 opacity-60">Earthen Cooling</p>
                            </div>
                            <div className="text-center group">
                                <p className="text-3xl md:text-4xl font-serif text-heritage-gold group-hover:scale-110 transition-transform">Hands</p>
                                <p className="text-[9px] md:text-[10px] uppercase font-bold tracking-[0.3em] mt-3 opacity-60">Human Intent</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}

