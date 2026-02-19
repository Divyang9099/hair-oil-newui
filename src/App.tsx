import { Toaster } from 'react-hot-toast';
import { Outlet } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MobileNav from '@/components/layout/MobileNav';

import { useEffect } from 'react';
import { useAuthStore } from '@/features/auth/store';
import { useCartStore } from '@/features/cart/store';
import { useWishlistStore } from '@/features/wishlist/store';
import { authApi } from '@/features/auth/api';

function App() {
  const { isAuthenticated } = useAuthStore();
  const { fetchCart } = useCartStore();
  const { fetchWishlist } = useWishlistStore();

  const { setUser, logout } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) {
      // Refresh user profile to ensure isVerified is up to date
      authApi.me().then(res => {
        setUser(res);
      }).catch((err) => {
        console.error('Profile sync failed:', err);
        // If 401, logout
        if (err.response?.status === 401) logout();
      });
      fetchCart();
      fetchWishlist();
    }
  }, [isAuthenticated, fetchCart, fetchWishlist, setUser, logout]);

  return (
    <div className="min-h-screen flex flex-col font-body bg-heritage-cream/20 pb-24 md:pb-0">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <MobileNav />
      <Toaster position="top-right" toastOptions={{
        style: {
          background: '#3F2A1E',
          color: '#fff',
        },
      }} />
    </div>
  );
}

export default App;
