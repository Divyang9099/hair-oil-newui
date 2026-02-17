import { Link } from 'react-router-dom';
import { ShoppingBag, Heart, LogOut } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { Button } from '@/components/ui/button';
import shamtaLogo from '@/assets/shamta-logo.png';

export default function Navbar() {
    const { user, logout } = useAuthStore();
    const { totalItems } = useCartStore();
    const wishlistItems = useWishlistStore((state) => state.items);
    const isLoggedIn = !!user;

    return (
        <nav className="bg-white border-b sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-3">
                    <img src={shamtaLogo} alt="Shamta Ayurvedic Hair Oil" className="h-20 w-auto object-contain" />
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex gap-10 text-sm font-medium">
                    <Link to="/shop" className="hover:text-heritage-gold transition">Shop</Link>
                    <Link to="/our-story" className="hover:text-heritage-gold transition">Our 20-Year Story</Link>
                    <Link to="/ingredients" className="hover:text-heritage-gold transition">Ingredients</Link>
                </div>

                {/* Icons */}
                <div className="flex items-center gap-6">
                    <Link to="/wishlist" className="relative group">
                        <Heart className="w-6 h-6 hover:text-heritage-gold transition" />
                        {wishlistItems.length > 0 && (
                            <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                                {wishlistItems.length}
                            </span>
                        )}
                    </Link>

                    <Link to="/cart" className="relative group">
                        <ShoppingBag className="w-6 h-6 hover:text-heritage-gold transition" />
                        {totalItems > 0 && (
                            <span className="absolute -top-1.5 -right-1.5 bg-heritage-terracotta text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                                {totalItems}
                            </span>
                        )}
                    </Link>

                    {isLoggedIn ? (
                        <div className="flex items-center gap-3">
                            <span className="text-sm hidden md:block">{user?.name}</span>
                            <button onClick={logout} className="text-gray-600 hover:text-red-600 transition">
                                <LogOut className="w-5 h-5" />
                            </button>
                        </div>
                    ) : (
                        <Link to="/login">
                            <Button className="bg-heritage-gold text-heritage-brown hover:bg-amber-500">Sign In</Button>
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}
