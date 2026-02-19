import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Search } from 'lucide-react';

const FAQS = [
    {
        category: "Product & Ingredients",
        items: [
            {
                q: "Is Heritage Hair Oil suitable for all hair types?",
                a: "Yes, our Ayurvedic formulation is tri-doshic, meaning it balances Vata, Pitta, and Kapha energies. It is lightweight enough for fine hair yet potent enough for thick, curly, or textured hair."
            },
            {
                q: "Are your ingredients 100% natural?",
                a: "Absolutely. We use only cold-pressed oils and organic herbs. No mineral oils, silicones, parabens, or synthetic fragrances. Just nature's purest essence."
            },
            {
                q: "How often should I use the oil?",
                a: "For best results, we recommend a deep scalp massage twice a week. Leave it on for at least 2 hours or overnight for maximum absorption before washing."
            }
        ]
    },
    {
        category: "Orders & Shipping",
        items: [
            {
                q: "Do you ship internationally?",
                a: "Currently, we ship across India and to select countries including USA, UK, and UAE. Shipping costs vary by location."
            },
            {
                q: "How long will my order take to arrive?",
                a: "Domestic orders typically arrive within 3-5 business days. International shipping can take 7-14 business days depending on customs."
            },
            {
                q: "Can I modify my order after placing it?",
                a: "We process orders quickly. If you need to make changes, please contact us within 2 hours of placing your order at hello@heritageoil.com."
            }
        ]
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<string | null>(null);

    const toggle = (id: string) => {
        setOpenIndex(openIndex === id ? null : id);
    };

    return (
        <div className="min-h-screen bg-heritage-cream/20 pb-20">
            <header className="bg-heritage-brown text-white py-20 text-center">
                <div className="container mx-auto px-6">
                    <span className="text-heritage-gold font-bold uppercase tracking-[0.3em] text-xs block mb-4">Common Questions</span>
                    <h1 className="text-4xl md:text-5xl font-serif mb-6">Frequently Asked Questions</h1>
                </div>
            </header>

            <div className="container mx-auto px-6 -mt-8">
                <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-heritage-gold/10">
                    <div className="relative mb-12">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search for answers..."
                            className="w-full pl-12 pr-4 py-4 rounded-xl bg-heritage-cream/10 border-transparent focus:bg-white focus:border-heritage-gold/30 focus:ring-4 focus:ring-heritage-gold/10 transition-all outline-none"
                        />
                    </div>

                    <div className="space-y-12">
                        {FAQS.map((category, catIdx) => (
                            <div key={catIdx}>
                                <h3 className="font-serif text-2xl text-heritage-green mb-6 border-b border-gray-100 pb-3">{category.category}</h3>
                                <div className="space-y-4">
                                    {category.items.map((item, itemIdx) => {
                                        const id = `${catIdx}-${itemIdx}`;
                                        const isOpen = openIndex === id;
                                        return (
                                            <div key={itemIdx} className="border border-gray-100 rounded-xl overflow-hidden hover:border-heritage-gold/30 transition-colors">
                                                <button
                                                    onClick={() => toggle(id)}
                                                    className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-heritage-cream/5 transition-colors"
                                                >
                                                    <span className={`font-bold ${isOpen ? 'text-heritage-green' : 'text-gray-700'}`}>{item.q}</span>
                                                    {isOpen ? <Minus className="w-5 h-5 text-heritage-gold shrink-0" /> : <Plus className="w-5 h-5 text-gray-400 shrink-0" />}
                                                </button>
                                                <AnimatePresence>
                                                    {isOpen && (
                                                        <motion.div
                                                            initial={{ height: 0, opacity: 0 }}
                                                            animate={{ height: 'auto', opacity: 1 }}
                                                            exit={{ height: 0, opacity: 0 }}
                                                            className="overflow-hidden bg-heritage-cream/10"
                                                        >
                                                            <div className="p-5 pt-0 text-gray-600 font-light leading-relaxed">
                                                                {item.a}
                                                            </div>
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
