import { motion } from 'framer-motion';

export default function OurStory() {
    return (
        <div className="min-h-screen bg-heritage-cream/10">
            {/* Header / Hero */}
            <section className="relative h-[80vh] flex items-center overflow-hidden">
                <img
                    src="/Gemini_Generated_Image_pbr7rlpbr7rlpbr7.png"
                    className="absolute inset-0 w-full h-full object-cover"
                    alt="Heritage Roots"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60"></div>
                <div className="container mx-auto px-6 relative z-10 text-center text-white">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                    >
                        <span className="text-heritage-gold font-bold tracking-[0.5em] text-xs uppercase mb-6 block">Legacy of 20 Years</span>
                        <h1 className="text-7xl md:text-9xl font-serif mb-8 leading-none drop-shadow-2xl italic">Our Sacred <br />Journey</h1>
                        <p className="text-xl md:text-2xl font-light max-w-2xl mx-auto italic text-heritage-cream/90">
                            "Before the branding, before the bottles—there was just a grandmother, a clay pot, and the sun."
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* The Beginning */}
            <section className="py-32 bg-white">
                <div className="container mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-24 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <img
                                src="/Gemini_Generated_Image_eiqhpneiqhpneiqh.png"
                                className="rounded-[3rem] shadow-2xl relative z-10 w-full object-cover aspect-[4/5]"
                                alt="Making process"
                            />
                            <div className="absolute -top-12 -left-12 w-64 h-64 bg-heritage-gold/20 rounded-full blur-[80px]"></div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="space-y-10"
                        >
                            <span className="text-heritage-gold font-bold tracking-[0.4em] text-xs uppercase">The Foundation</span>
                            <h2 className="text-5xl md:text-7xl font-serif text-heritage-green leading-tight">Born in an <br /><span className="italic">Ahmedabad Kitchen</span></h2>
                            <div className="space-y-8 text-gray-600 leading-relaxed text-xl font-light">
                                <p>
                                    Our story doesn't begin in a corporate office or a sterile laboratory. It began in 2004, amidst the aroma of fresh curry leaves and cold-pressed oils in my grandmother’s kitchen.
                                </p>
                                <p className="italic font-normal text-heritage-brown">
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
            <section className="py-32 bg-heritage-green text-white relative overflow-hidden">
                <img src="/Gemini_Generated_Image_j4qz7pj4qz7pj4qz.png" className="absolute right-0 top-0 h-full w-1/2 object-cover opacity-30 mask-gradient-left hidden lg:block" />
                <div className="container mx-auto px-6 relative z-10">
                    <div className="max-w-xl">
                        <span className="text-heritage-gold font-bold tracking-[0.4em] text-xs uppercase mb-8 block">The Vibration</span>
                        <h2 className="text-5xl font-serif mb-10 leading-tight">Beyond Hair, <br /><span className="text-heritage-gold italic">Pure Wellness</span></h2>
                        <div className="space-y-10">
                            {[
                                { title: "Dharma (Duty)", desc: "Our duty is to the soil and to you. We source only what is sustainable." },
                                { title: "Satya (Truth)", desc: "Transparency is our heritage. No hidden fillers, no synthetic masking." },
                                { title: "Ahinsa (Non-Violence)", desc: "Cruelty-free by descent. We respect every living vibration." }
                            ].map((value, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="border-l-2 border-heritage-gold/30 pl-8"
                                >
                                    <h3 className="text-2xl font-serif text-heritage-gold mb-2">{value.title}</h3>
                                    <p className="text-gray-300 font-light">{value.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* The Daily Ritual */}
            <section className="py-32 bg-white">
                <div className="container mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-24 items-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            className="order-2 lg:order-1"
                        >
                            <h2 className="text-5xl font-serif text-heritage-green mb-8">The Modern Apothecary</h2>
                            <p className="text-xl text-gray-600 leading-relaxed mb-10 font-light">
                                Today, we combine Baa's ancient wisdom with modern dermatological standards. Our process remains slow, but our reach is global. Every bottle is a bridge between the peace of the past and the rhythm of your present.
                            </p>
                            <div className="p-10 bg-heritage-cream/30 rounded-[2.5rem] border border-heritage-gold/10">
                                <p className="text-2xl font-serif italic text-heritage-brown text-center">
                                    "We aren't selling hair oil. We are sharing a piece of our home."
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="order-1 lg:order-2"
                        >
                            <img
                                src="/Gemini_Generated_Image_sn2ub8sn2ub8sn2u.png"
                                className="rounded-[3rem] shadow-2xl relative z-10 w-full object-cover"
                                alt="Ritual of hair care"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-32 bg-heritage-cream/50 text-center">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="max-w-2xl mx-auto"
                    >
                        <img src="/Gemini_Generated_Image_gjbbe9gjbbe9gjbb.png" className="w-20 h-20 mx-auto rounded-full mb-8 shadow-xl border-4 border-white" />
                        <h2 className="text-4xl font-serif text-heritage-green mb-6 italic lowercase">Experience the legacy</h2>
                        <a href="/shop" className="inline-block bg-heritage-green text-white px-12 py-5 rounded-full font-bold uppercase tracking-widest hover:bg-black transition duration-300 shadow-2xl shadow-heritage-green/20">
                            Shop the collection
                        </a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
