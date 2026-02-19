import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Clock, Send } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'react-hot-toast';

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        toast.success('Message sent successfully! We will reply shortly.');
        setFormData({ name: '', email: '', message: '' });
        setIsSubmitting(false);
    };

    return (
        <div className="min-h-screen bg-heritage-cream/20">
            {/* Header */}
            <header className="bg-heritage-brown text-white py-20 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="container mx-auto px-6"
                >
                    <span className="text-heritage-gold font-bold uppercase tracking-[0.3em] text-xs block mb-4">Get in Touch</span>
                    <h1 className="text-4xl md:text-6xl font-serif mb-6">Contact Us</h1>
                    <p className="opacity-80 max-w-xl mx-auto font-light text-lg">
                        We'd love to hear from you. Whether you have a question about our rituals, need assistance with an order, or just want to say hello.
                    </p>
                </motion.div>
            </header>

            <div className="container mx-auto px-6 py-16 md:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
                    {/* Contact Info */}
                    <div className="space-y-12">
                        <div>
                            <h2 className="text-3xl font-serif text-heritage-green mb-8 italic">Heritage Headquarters</h2>
                            <div className="space-y-8">
                                <InfoItem
                                    icon={MapPin}
                                    title="Visit Us"
                                    content="123 Heritage Lane, Ahmedabad, Gujarat, India 380001"
                                />
                                <InfoItem
                                    icon={Mail}
                                    title="Email Us"
                                    content="hello@heritageoil.com"
                                />
                                <InfoItem
                                    icon={Phone}
                                    title="Call Us"
                                    content="+91 98765 43210"
                                />
                                <InfoItem
                                    icon={Clock}
                                    title="Office Hours"
                                    content="Mon - Fri: 9:00 AM - 6:00 PM IST"
                                />
                            </div>
                        </div>

                        <div className="p-8 bg-white rounded-3xl border border-heritage-gold/10 shadow-lg">
                            <h3 className="font-serif text-xl text-heritage-green mb-4">Wholesale Inquiries</h3>
                            <p className="text-gray-600 mb-6 font-light">
                                Interested in stocking Heritage Hair Oil in your boutique or salon? We'd be honored to partner with you.
                            </p>
                            <a href="mailto:wholesale@heritageoil.com" className="text-heritage-gold font-bold uppercase tracking-widest text-xs hover:text-heritage-brown transition-colors">
                                Contact Wholesale &rarr;
                            </a>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-heritage-gold/5"
                    >
                        <h2 className="text-2xl font-serif text-heritage-green mb-8">Send a Message</h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Your Name</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full bg-heritage-cream/10 border border-gray-200 rounded-xl px-4 py-4 focus:ring-2 focus:ring-heritage-gold/20 focus:border-heritage-gold outline-none transition-all"
                                    placeholder="Jane Doe"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full bg-heritage-cream/10 border border-gray-200 rounded-xl px-4 py-4 focus:ring-2 focus:ring-heritage-gold/20 focus:border-heritage-gold outline-none transition-all"
                                    placeholder="jane@example.com"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Message</label>
                                <textarea
                                    required
                                    rows={5}
                                    value={formData.message}
                                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full bg-heritage-cream/10 border border-gray-200 rounded-xl px-4 py-4 focus:ring-2 focus:ring-heritage-gold/20 focus:border-heritage-gold outline-none transition-all resize-none"
                                    placeholder="How can we help you?"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-heritage-green text-white font-bold py-5 rounded-xl hover:bg-black transition-all flex items-center justify-center gap-3 shadow-lg shadow-heritage-green/20 disabled:opacity-70"
                            >
                                {isSubmitting ? 'Sending...' : 'Send Message'}
                                {!isSubmitting && <Send className="w-4 h-4" />}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

function InfoItem({ icon: Icon, title, content }: any) {
    return (
        <div className="flex gap-6 items-start">
            <div className="w-12 h-12 rounded-xl bg-heritage-cream flex items-center justify-center text-heritage-brown shrink-0">
                <Icon className="w-5 h-5" />
            </div>
            <div>
                <h4 className="font-bold text-heritage-brown mb-1">{title}</h4>
                <p className="text-gray-600 font-light">{content}</p>
            </div>
        </div>
    );
}
