import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function OurStory() {
    return (
        <div className="min-h-screen bg-heritage-cream/10">
            {/* Header / Hero */}
            <section className="relative h-[70vh] md:h-[80vh] flex items-center overflow-hidden">
                <img
                    src="/Gemini_Generated_Image_pbr7rlpbr7rlpbr7.png"
                    className="absolute inset-0 w-full h-full object-cover"
                    alt="Heritage Roots"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/80"></div>
                <div className="container mx-auto px-6 relative z-10 text-center text-white">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-4xl mx-auto"
                    >
                        <span className="text-heritage-gold font-bold tracking-[0.4em] text-[10px] md:text-xs uppercase mb-4 md:mb-6 block">Legacy of 20 Years</span>
                        <h1 className="text-5xl sm:text-6xl md:text-9xl font-serif mb-6 md:mb-8 leading-tight drop-shadow-2xl italic">Our Sacred <br className="hidden sm:block" />Journey</h1>
                        <p className="text-lg md:text-2xl font-light max-w-2xl mx-auto italic text-heritage-cream/90 px-4">
                            "Before the branding, before the bottles—there was just a grandmother, a clay pot, and the sun."
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* The Beginning */}
            <section className="py-20 md:py-32 bg-white">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row gap-16 md:gap-24 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="w-full lg:w-1/2 relative"
                        >
                            <img
                                src="/Gemini_Generated_Image_eiqhpneiqhpneiqh.png"
                                className="rounded-3xl md:rounded-[3rem] shadow-2xl relative z-10 w-full object-cover aspect-[4/5]"
                                alt="Making process"
                            />
                            <div className="absolute -top-6 -left-6 md:-top-12 md:-left-12 w-48 md:w-64 h-48 md:h-64 bg-heritage-gold/20 rounded-full blur-[60px] md:blur-[80px]"></div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="w-full lg:w-1/2 space-y-6 md:space-y-10 text-center lg:text-left"
                        >
                            <span className="text-heritage-gold font-bold tracking-[0.4em] text-[10px] md:text-xs uppercase">The Foundation</span>
                            <h2 className="text-4xl md:text-7xl font-serif text-heritage-green leading-tight">Born in an <br /><span className="italic">Ahmedabad Kitchen</span></h2>
                            <div className="space-y-6 md:space-y-8 text-gray-600 leading-relaxed text-lg md:text-xl font-light">
                                <p>
                                    Our story doesn't begin in a corporate office or a sterile laboratory. It began in 2004, amidst the aroma of fresh curry leaves and cold-pressed oils in my grandmother’s kitchen.
                                </p>
                                <p className="italic font-normal text-heritage-brown bg-heritage-cream/40 p-6 rounded-2xl border-l-4 border-heritage-gold">
                                    "Baa didn't believe in machines. She believed the oil needed to 'breathe' the same air we did."
                                </p>
                                <p>
                                    She would spend weeks curing herbs, her hands stained with the goodness of Amla and Bhringraj. Every bottle we make today is still measured against the memory of that first kitchen pot.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Cultural Impact / Values */}
            <section className="py-20 md:py-32 bg-heritage-green text-white relative overflow-hidden">
                <img src="/Gemini_Generated_Image_j4qz7pj4qz7pj4qz.png" className="absolute right-0 top-0 h-full w-1/2 object-cover opacity-20 hidden lg:block" style={{ maskImage: 'linear-gradient(to left, black, transparent)' }} />
                <div className="container mx-auto px-6 relative z-10">
                    <div className="max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">
                        <span className="text-heritage-gold font-bold tracking-[0.4em] text-[10px] md:text-xs uppercase mb-6 md:mb-8 block">The Vibration</span>
                        <h2 className="text-4xl md:text-5xl font-serif mb-10 md:mb-12 leading-tight">Beyond Hair, <br /><span className="text-heritage-gold italic">Pure Wellness</span></h2>
                        <div className="space-y-8 md:space-y-10">
                            {[
                                { title: "Dharma (Duty)", desc: "Our duty is to the soil and to you. We source only what is sustainable." },
                                { title: "Satya (Truth)", desc: "Transparency is our heritage. No hidden fillers, no synthetic masking." },
                                { title: "Ahinsa (Non-Violence)", desc: "Cruelty-free by descent. We respect every living vibration." }
                            ].map((value, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="border-l-2 border-heritage-gold/30 pl-6 md:pl-8 text-left"
                                >
                                    <h3 className="text-xl md:text-2xl font-serif text-heritage-gold mb-2">{value.title}</h3>
                                    <p className="text-sm md:text-base text-gray-300 font-light leading-relaxed">{value.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* The Daily Ritual */}
            <section className="py-20 md:py-32 bg-white">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row gap-16 md:gap-24 items-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="w-full lg:w-1/2 order-2 lg:order-1 text-center lg:text-left"
                        >
                            <h2 className="text-4xl md:text-5xl font-serif text-heritage-green mb-6 md:mb-8">The Modern Apothecary</h2>
                            <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8 md:mb-10 font-light">
                                Today, we combine Baa's ancient wisdom with modern dermatological standards. Our process remains slow, but our reach is global. Every bottle is a bridge between the peace of the past and the rhythm of your present.
                            </p>
                            <div className="p-8 md:p-10 bg-heritage-cream/30 rounded-3xl md:rounded-[2.5rem] border border-heritage-gold/10">
                                <p className="text-xl md:text-2xl font-serif italic text-heritage-brown text-center leading-relaxed">
                                    "We aren't selling hair oil. We are sharing a piece of our home."
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="w-full lg:w-1/2 order-1 lg:order-2"
                        >
                            <img
                                src="/Gemini_Generated_Image_sn2ub8sn2ub8sn2u.png"
                                className="rounded-3xl md:rounded-[3rem] shadow-2xl relative z-10 w-full object-cover aspect-video lg:aspect-auto"
                                alt="Ritual of hair care"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-20 md:py-32 bg-heritage-cream/50 text-center relative overflow-hidden">
                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="max-w-2xl mx-auto"
                    >
                        <img src="/Gemini_Generated_Image_gjbbe9gjbbe9gjbb.png" className="w-16 h-16 md:w-20 md:h-20 mx-auto rounded-full mb-6 md:mb-8 shadow-xl border-4 border-white" alt="Avatar" />
                        <h2 className="text-3xl md:text-4xl font-serif text-heritage-green mb-6 md:mb-10 italic lowercase">Experience the legacy</h2>
                        <Link to="/shop" className="inline-block bg-heritage-green text-white px-10 md:px-12 py-4 md:py-5 rounded-full font-bold uppercase tracking-widest hover:bg-black transition duration-300 shadow-2xl shadow-heritage-green/20 text-sm md:text-base">
                            Shop the collection
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}

