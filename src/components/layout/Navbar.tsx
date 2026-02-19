import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, LogOut, Menu, X, User } from 'lucide-react';
import { useAuthStore } from '@/features/auth/store';
import { useCartStore } from '@/features/cart/store';
import { useWishlistStore } from '@/features/wishlist/store';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import shamtaLogo from '@/assets/shamta-logo.png';

export default function Navbar() {
    const { user, logout } = useAuthStore();
    const { totalItems } = useCartStore();
    const wishlistItems = useWishlistStore((state) => state.items);
    const isLoggedIn = !!user;
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    // Lock body scroll when menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMenuOpen]);

    const handleNavClick = (path: string) => {
        setIsMenuOpen(false);
        navigate(path);
        // Scroll to top after navigation
        setTimeout(() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 100);
    };

    const navLinks = [
        { name: 'Shop', path: '/shop' },
        { name: 'Our 20-Year Story', path: '/our-story' },
        { name: 'Ingredients', path: '/ingredients' },
    ];

    return (
        <nav className="bg-white border-b sticky top-0 z-50 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-24">
                    <div className="flex items-center gap-2">
                        {/* Hamburger Menu (Mobile Only) */}
                        <button
                            onClick={toggleMenu}
                            className="p-2 md:hidden text-heritage-brown hover:text-heritage-gold transition-colors z-50"
                            aria-label="Toggle menu"
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>

                        {/* Logo - Starts next to menu on mobile */}
                        <Link
                            to="/"
                            onClick={() => handleNavClick('/')}
                            className="flex items-center gap-3 z-40"
                        >
                            <img src={shamtaLogo} alt="Heritage Hair Oil" className="h-10 sm:h-12 md:h-20 w-auto object-contain max-w-[120px] sm:max-w-none" />
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex gap-10 text-sm font-bold uppercase tracking-widest text-heritage-brown">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                                className="hover:text-heritage-gold transition-colors relative group"
                            >
                                {link.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-heritage-gold transition-all group-hover:w-full"></span>
                            </Link>
                        ))}
                    </div>

                    {/* Icons */}
                    <div className="flex items-center gap-2 md:gap-6">
                        <Link to="/wishlist" className="p-1.5 md:p-2 relative group" aria-label="Favorites">
                            <Heart className="w-5 h-5 md:w-6 md:h-6 group-hover:text-heritage-gold transition-colors" />
                            {wishlistItems.length > 0 && (
                                <span className="absolute top-0 right-0 bg-heritage-gold text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                                    {wishlistItems.length}
                                </span>
                            )}
                        </Link>

                        <Link to="/cart" className="p-1.5 md:p-2 relative group" aria-label="Shopping Cart">
                            <ShoppingBag className="w-5 h-5 md:w-6 md:h-6 group-hover:text-heritage-gold transition-colors" />
                            {totalItems > 0 && (
                                <span className="absolute top-0 right-0 bg-heritage-terracotta text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                                    {totalItems}
                                </span>
                            )}
                        </Link>

                        <div className="hidden md:block h-6 w-px bg-gray-200 mx-2"></div>

                        {isLoggedIn ? (
                            <div className="flex items-center gap-2 md:gap-4">
                                <Link to="/profile" className="text-xs font-bold uppercase tracking-wider hidden lg:block text-heritage-brown hover:text-heritage-gold transition-colors">
                                    {user?.name}
                                </Link>
                                <button onClick={logout} className="p-1.5 md:p-2 text-gray-500 hover:text-red-600 transition-colors" aria-label="Logout">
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
                            <Link to="/login" className="md:hidden p-1.5" aria-label="Login">
                                <User className="w-5 h-5" />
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
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] md:hidden"
                        />
                        <motion.div
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed top-0 left-0 bottom-0 w-[75%] max-w-[280px] bg-white z-[70] md:hidden shadow-2xl flex flex-col overflow-hidden"
                        >
                            <div className="p-4 border-b flex items-center justify-between shrink-0">
                                <img src={shamtaLogo} alt="Heritage Hair Oil" className="h-10 w-auto object-contain" />
                                <button onClick={toggleMenu} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto px-4 py-6">
                                <div className="space-y-4">
                                    {navLinks.map((link) => (
                                        <button
                                            key={link.name}
                                            onClick={() => handleNavClick(link.path)}
                                            className="block w-full text-left text-xl font-serif text-heritage-brown hover:text-heritage-gold transition-colors py-2"
                                        >
                                            {link.name}
                                        </button>
                                    ))}
                                </div>

                                <div className="mt-8 pt-8 border-t">
                                    {isLoggedIn ? (
                                        <div className="space-y-4">
                                            <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Account</p>
                                            <div className="flex items-center gap-3 text-heritage-brown">
                                                <div className="w-8 h-8 bg-heritage-gold/20 flex items-center justify-center rounded-full">
                                                    <User size={16} className="text-heritage-gold" />
                                                </div>
                                                <Link to="/profile" onClick={toggleMenu} className="font-bold text-sm hover:text-heritage-gold transition-colors">
                                                    {user?.name}
                                                </Link>
                                            </div>
                                            <button
                                                onClick={() => { logout(); toggleMenu(); }}
                                                className="w-full bg-red-50 text-red-600 font-bold py-3 rounded-xl flex items-center justify-center gap-2 text-sm"
                                            >
                                                <LogOut size={16} /> Logout
                                            </button>
                                        </div>
                                    ) : (
                                        <button onClick={() => handleNavClick('/login')} className="w-full">
                                            <Button className="w-full bg-heritage-gold text-heritage-brown font-bold py-6 rounded-2xl text-base hover:bg-heritage-brown hover:text-white">
                                                Sign In to Ritual
                                            </Button>
                                        </button>
                                    )}
                                </div>
                            </div>

                            <div className="p-4 bg-heritage-cream/50 shrink-0">
                                <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-heritage-gold/60 mb-3">Follow the tradition</p>
                                <div className="flex gap-3">
                                    {['Instagram', 'Facebook', 'Twitter'].map(social => (
                                        <div key={social} className="w-8 h-8 rounded-full bg-white border border-heritage-gold/20 flex items-center justify-center text-heritage-brown">
                                            <div className="w-1 h-1 bg-heritage-gold rounded-full"></div>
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

