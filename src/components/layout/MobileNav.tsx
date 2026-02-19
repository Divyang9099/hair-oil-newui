
import { Link, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, User, History, Search } from 'lucide-react';
import { useCartStore } from '@/features/cart/store';
import { motion } from 'framer-motion';

export default function MobileNav() {
    const location = useLocation();
    const { totalItems } = useCartStore();

    const isActive = (path: string) => location.pathname === path;

    const navItems = [
        { path: '/', icon: Home, label: 'Home' },
        { path: '/shop', icon: Search, label: 'Shop' },
        { path: '/cart', icon: ShoppingBag, label: 'Cart', badge: totalItems },
        { path: '/orders', icon: History, label: 'Orders' },
        { path: '/profile', icon: User, label: 'Profile' },
    ];

    return (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-lg border-t border-heritage-gold/20 pb-safe-area-inset-bottom">
            <nav className="flex items-center justify-around p-2">
                {navItems.map((item) => {
                    const active = isActive(item.path);
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`relative flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300 ${active ? 'text-heritage-green scale-105' : 'text-gray-400 hover:text-heritage-brown'
                                }`}
                        >
                            {active && (
                                <motion.div
                                    layoutId="nav-indicator"
                                    className="absolute -top-2 w-12 h-1 bg-heritage-gold rounded-full"
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}
                            <div className="relative">
                                <item.icon className={`w-6 h-6 ${active ? 'fill-current' : ''}`} strokeWidth={active ? 2.5 : 2} />
                                {item.badge && item.badge > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-heritage-gold text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold shadow-sm">
                                        {item.badge}
                                    </span>
                                )}
                            </div>
                            <span className="text-[10px] font-bold uppercase tracking-widest">{item.label}</span>
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
}
