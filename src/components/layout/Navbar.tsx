import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Heart, LogOut, Menu, X, User } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import shamtaLogo from '@/assets/shamta-logo.png';

export default function Navbar() {
    const { user, logout } = useAuthStore();
    const { totalItems } = useCartStore();
    const wishlistItems = useWishlistStore((state) => state.items);
    const isLoggedIn = !!user;
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const navLinks = [
        { name: 'Shop', path: '/shop' },
        { name: 'Our 20-Year Story', path: '/our-story' },
        { name: 'Ingredients', path: '/ingredients' },
    ];

    return (
        <nav className="bg-white border-b sticky top-0 z-[100]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20 md:h-24">
                    {/* Hamburger Menu (Mobile Only) */}
                    <button
                        onClick={toggleMenu}
                        className="p-2 md:hidden text-heritage-brown hover:text-heritage-gold transition-colors"
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>

                    {/* Logo - Centered on Mobile, Start on Desktop */}
                    <Link to="/" className="flex items-center gap-3 absolute left-1/2 -translate-x-1/2 md:relative md:left-0 md:translate-x-0">
                        <img src={shamtaLogo} alt="Heritage Hair Oil" className="h-14 md:h-20 w-auto object-contain" />
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex gap-10 text-sm font-bold uppercase tracking-widest text-heritage-brown">
                        {navLinks.map((link) => (
                            <Link key={link.name} to={link.path} className="hover:text-heritage-gold transition-colors relative group">
                                {link.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-heritage-gold transition-all group-hover:w-full"></span>
                            </Link>
                        ))}
                    </div>

                    {/* Icons */}
                    <div className="flex items-center gap-3 md:gap-6">
                        <Link to="/wishlist" className="p-2 relative group" aria-label="Favorites">
                            <Heart className="w-5 h-5 md:w-6 md:h-6 group-hover:text-heritage-gold transition-colors" />
                            {wishlistItems.length > 0 && (
                                <span className="absolute top-1 right-1 bg-heritage-gold text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                                    {wishlistItems.length}
                                </span>
                            )}
                        </Link>

                        <Link to="/cart" className="p-2 relative group" aria-label="Shopping Cart">
                            <ShoppingBag className="w-5 h-5 md:w-6 md:h-6 group-hover:text-heritage-gold transition-colors" />
                            {totalItems > 0 && (
                                <span className="absolute top-1 right-1 bg-heritage-terracotta text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                                    {totalItems}
                                </span>
                            )}
                        </Link>

                        <div className="hidden md:block h-6 w-px bg-gray-200 mx-2"></div>

                        {isLoggedIn ? (
                            <div className="flex items-center gap-4">
                                <span className="text-xs font-bold uppercase tracking-wider hidden lg:block text-heritage-brown">{user?.name}</span>
                                <button onClick={logout} className="p-2 text-gray-500 hover:text-red-600 transition-colors" aria-label="Logout">
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </div>
                        ) : (
                            <Link to="/login" className="hidden md:block">
                                <Button className="bg-heritage-gold text-heritage-brown hover:bg-heritage-brown hover:text-white rounded-full px-6 font-bold uppercase tracking-tighter transition-all">
                                    Sign In
                                </Button>
                            </Link>
                        )}

                        {/* Mobile User Icon */}
                        {!isLoggedIn && (
                            <Link to="/login" className="md:hidden p-2" aria-label="Login">
                                <User className="w-6 h-6" />
                            </Link>
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile Sidebar Navigation */}
            <AnimatePresence>
                {isMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={toggleMenu}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110] md:hidden"
                        />
                        <motion.div
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed inset-y-0 left-0 w-[80%] max-w-sm bg-white z-[120] md:hidden shadow-2xl flex flex-col"
                        >
                            <div className="p-6 border-b flex items-center justify-between">
                                <img src={shamtaLogo} alt="Heritage Hair Oil" className="h-12 w-auto object-contain" />
                                <button onClick={toggleMenu} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto px-6 py-8">
                                <div className="space-y-6">
                                    {navLinks.map((link) => (
                                        <Link
                                            key={link.name}
                                            to={link.path}
                                            onClick={toggleMenu}
                                            className="block text-2xl font-serif text-heritage-brown hover:text-heritage-gold transition-colors"
                                        >
                                            {link.name}
                                        </Link>
                                    ))}
                                </div>

                                <div className="mt-12 pt-12 border-t">
                                    {isLoggedIn ? (
                                        <div className="space-y-6">
                                            <p className="text-sm font-bold uppercase tracking-widest text-gray-400">Account</p>
                                            <div className="flex items-center gap-4 text-heritage-brown">
                                                <div className="w-10 h-10 bg-heritage-gold/20 flex items-center justify-center rounded-full">
                                                    <User size={20} className="text-heritage-gold" />
                                                </div>
                                                <span className="font-bold">{user?.name}</span>
                                            </div>
                                            <button
                                                onClick={() => { logout(); toggleMenu(); }}
                                                className="w-full bg-red-50 text-red-600 font-bold py-4 rounded-xl flex items-center justify-center gap-2"
                                            >
                                                <LogOut size={20} /> Logout
                                            </button>
                                        </div>
                                    ) : (
                                        <Link to="/login" onClick={toggleMenu}>
                                            <Button className="w-full bg-heritage-gold text-heritage-brown font-bold py-8 rounded-2xl text-lg hover:bg-heritage-brown hover:text-white">
                                                Sign In to Ritual
                                            </Button>
                                        </Link>
                                    )}
                                </div>
                            </div>

                            <div className="p-8 bg-heritage-cream/50 mt-auto">
                                <p className="text-xs uppercase tracking-[0.2em] font-bold text-heritage-gold/60 mb-4">Follow the tradition</p>
                                <div className="flex gap-4">
                                    {['Instagram', 'Facebook', 'Twitter'].map(social => (
                                        <div key={social} className="w-10 h-10 rounded-full bg-white border border-heritage-gold/20 flex items-center justify-center text-heritage-brown">
                                            <div className="w-1.5 h-1.5 bg-heritage-gold rounded-full"></div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </nav>
    );
}

