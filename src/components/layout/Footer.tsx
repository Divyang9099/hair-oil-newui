import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';
import shamtaLogoWhite from '@/assets/shamta-logo-white.png';

export default function Footer() {
    return (
        <footer className="bg-heritage-brown text-white pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    <div className="space-y-6">
                        <Link to="/" className="flex items-center gap-3">
                            <img src={shamtaLogoWhite} alt="Shamta Ayurvedic Hair Oil" className="h-20 w-auto object-contain" />
                        </Link>
                        <p className="text-sm opacity-70 leading-relaxed font-light">
                            Preserving the ancient art of slow-infused Ayurvedic hair care for the modern world. Small batches, big love, 20 years of legacy.
                        </p>
                        <div className="flex gap-4">
                            <SocialIcon icon={Instagram} />
                            <SocialIcon icon={Facebook} />
                            <SocialIcon icon={Twitter} />
                        </div>
                    </div>

                    <div>
                        <h4 className="font-serif text-xl mb-6 text-heritage-gold">Quick Explore</h4>
                        <ul className="space-y-4 text-sm font-light">
                            <li><NavLink to="/shop">Shop Collection</NavLink></li>
                            <li><NavLink to="/our-story">Our 20-Year Journey</NavLink></li>
                            <li><NavLink to="/ingredients">Pure Ingredients</NavLink></li>
                            <li><NavLink to="/wishlist">Your Favorites</NavLink></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-serif text-xl mb-6 text-heritage-gold">Customer Care</h4>
                        <ul className="space-y-4 text-sm font-light">
                            <li><NavLink to="/shipping">Shipping Policy</NavLink></li>
                            <li><NavLink to="/returns">Refunds & Returns</NavLink></li>
                            <li><NavLink to="/faq">Common Questions</NavLink></li>
                            <li><NavLink to="/contact">Reach Out</NavLink></li>
                        </ul>
                    </div>

                    <div className="space-y-6">
                        <h4 className="font-serif text-xl mb-6 text-heritage-gold">Get in Touch</h4>
                        <div className="space-y-4 text-sm font-light">
                            <ContactItem icon={MapPin} text="Ahmedabad, Gujarat, India" />
                            <ContactItem icon={Phone} text="+91 98765 43210" />
                            <ContactItem icon={Mail} text="hello@heritageoil.com" />
                        </div>
                        <div className="pt-4">
                            <p className="text-xs text-heritage-gold/60 uppercase tracking-widest font-bold mb-3">Newsletter</p>
                            <div className="flex gap-2">
                                <input
                                    type="email"
                                    placeholder="Your email"
                                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-xs focus:border-heritage-gold outline-none flex-1"
                                />
                                <button className="bg-heritage-gold text-heritage-brown px-4 py-2 rounded-lg text-xs font-bold hover:bg-white transition">Join</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em] font-bold text-white/40">
                    <p>© 2026 Shamta Ayurvedic. All Rights Reserved.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-heritage-gold transition">Privacy Policy</a>
                        <a href="#" className="hover:text-heritage-gold transition">Terms of Service</a>
                    </div>
                    <p>Handcrafted in Ahmedabad</p>
                </div>
            </div>
        </footer>
    );
}

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
    return (
        <Link to={to} className="opacity-70 hover:opacity-100 hover:text-heritage-gold transition-all flex items-center gap-2 group">
            {children}
        </Link>
    );
}

function SocialIcon({ icon: Icon }: any) {
    return (
        <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-heritage-gold hover:text-heritage-brown transition shadow-lg">
            <Icon className="w-4 h-4" />
        </a>
    );
}

function ContactItem({ icon: Icon, text }: { icon: any; text: string }) {
    return (
        <div className="flex items-center gap-4 group cursor-pointer">
            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-heritage-gold/20 transition">
                <Icon className="w-4 h-4 text-heritage-gold" />
            </div>
            <span className="opacity-70 group-hover:opacity-100 transition">{text}</span>
        </div>
    );
}
