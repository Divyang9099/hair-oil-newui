import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';
import shamtaLogo from '@/assets/shamta-logo.png';

export default function Footer() {
    return (
        <footer className="bg-heritage-brown text-white pt-16 md:pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Section */}
                    <div className="space-y-6 text-center sm:text-left">
                        <Link to="/" className="inline-block bg-white p-3 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300">
                            <img src={shamtaLogo} alt="Heritage Hair Oil" className="h-12 md:h-16 w-auto object-contain" />
                        </Link>
                        <p className="text-sm opacity-70 leading-relaxed font-light max-w-xs mx-auto sm:mx-0">
                            Preserving the ancient art of slow-infused Ayurvedic hair care for the modern world. Small batches, big love, 20 years of legacy.
                        </p>
                        <div className="flex justify-center sm:justify-start gap-4">
                            <SocialIcon icon={Instagram} />
                            <SocialIcon icon={Facebook} />
                            <SocialIcon icon={Twitter} />
                        </div>
                    </div>

                    {/* Quick Explore */}
                    <div className="text-center sm:text-left">
                        <h4 className="font-serif text-xl mb-6 text-heritage-gold">Quick Explore</h4>
                        <ul className="space-y-4 text-sm font-light">
                            <li><NavLink to="/shop">Shop Collection</NavLink></li>
                            <li><NavLink to="/our-story">Our 20-Year Journey</NavLink></li>
                            <li><NavLink to="/ingredients">Pure Ingredients</NavLink></li>
                            <li><NavLink to="/wishlist">Your Favorites</NavLink></li>
                        </ul>
                    </div>

                    {/* Customer Care */}
                    <div className="text-center sm:text-left">
                        <h4 className="font-serif text-xl mb-6 text-heritage-gold">Customer Care</h4>
                        <ul className="space-y-4 text-sm font-light">
                            <li><NavLink to="/shipping">Shipping Policy</NavLink></li>
                            <li><NavLink to="/returns">Refunds & Returns</NavLink></li>
                            <li><NavLink to="/faq">Common Questions</NavLink></li>
                            <li><NavLink to="/contact">Reach Out</NavLink></li>
                        </ul>
                    </div>

                    {/* Contact & Newsletter */}
                    <div className="space-y-8 text-center sm:text-left">
                        <div className="space-y-6">
                            <h4 className="font-serif text-xl text-heritage-gold">Get in Touch</h4>
                            <div className="space-y-4 text-sm font-light">
                                <ContactItem icon={MapPin} text="Ahmedabad, Gujarat, India" />
                                <ContactItem icon={Phone} text="+91 98765 43210" />
                                <ContactItem icon={Mail} text="hello@heritageoil.com" />
                            </div>
                        </div>

                        <div className="pt-4 max-w-sm mx-auto sm:mx-0">
                            <p className="text-[10px] text-heritage-gold/60 uppercase tracking-[0.2em] font-bold mb-4">Newsletter</p>
                            <div className="flex gap-2">
                                <input
                                    type="email"
                                    placeholder="Your email"
                                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-xs focus:border-heritage-gold outline-none flex-1 min-h-[48px]"
                                />
                                <button className="bg-heritage-gold text-heritage-brown px-6 py-2 rounded-lg text-xs font-bold hover:bg-white transition min-h-[48px]">Join</button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-bold text-white/40 text-center md:text-left">
                    <p>© 2026 Heritage Ayurvedic. All Rights Reserved.</p>
                    <div className="flex flex-wrap justify-center gap-6 md:gap-8">
                        <Link to="/privacy" className="hover:text-heritage-gold transition">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-heritage-gold transition">Terms of Service</Link>
                    </div>
                    <p className="hidden sm:block">Handcrafted in Ahmedabad</p>
                </div>
            </div>
        </footer>
    );
}

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
    return (
        <Link to={to} className="opacity-70 hover:opacity-100 hover:text-heritage-gold transition-all flex items-center justify-center sm:justify-start gap-2 group min-h-[32px]">
            {children}
        </Link>
    );
}

function SocialIcon({ icon: Icon }: any) {
    return (
        <a href="#" className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-heritage-gold hover:text-heritage-brown transition shadow-lg shrink-0">
            <Icon className="w-4 h-4" />
        </a>
    );
}

function ContactItem({ icon: Icon, text }: { icon: any; text: string }) {
    return (
        <div className="flex items-center justify-center sm:justify-start gap-4 group cursor-pointer min-h-[40px]">
            <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-heritage-gold/20 transition shrink-0">
                <Icon className="w-4 h-4 text-heritage-gold" />
            </div>
            <span className="opacity-70 group-hover:opacity-100 transition truncate">{text}</span>
        </div>
    );
}

