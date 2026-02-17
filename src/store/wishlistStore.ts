import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/types';

interface WishlistState {
    items: Product[];
    toggleItem: (product: Product) => void;
    hasItem: (id: string) => boolean;
    clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>()(
    persist(
        (set, get) => ({
            items: [],
            toggleItem: (product) => {
                const items = get().items;
                const exists = items.some(p => p._id === product._id);
                set({
                    items: exists
                        ? items.filter(p => p._id !== product._id)
                        : [...items, product]
                });
            },
            hasItem: (id) => get().items.some(p => p._id === id),
            clearWishlist: () => set({ items: [] })
        }),
        { name: 'heritage-wishlist' }
    )
);
