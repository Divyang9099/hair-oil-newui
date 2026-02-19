/**
 * features/wishlist/store.ts
 * Zustand wishlist store — syncs with backend when authenticated,
 * falls back to local-only when guest.
 *
 * Backend response shape: { _id, user, products: Product[] }
 */
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { wishlistApi } from './api';
import { useAuthStore } from '@/features/auth/store';
import type { Product } from '@/types';

interface WishlistState {
    items: Product[];
    isLoading: boolean;
    // Actions
    fetchWishlist: () => Promise<void>;
    toggleItem: (product: Product) => Promise<void>;
    hasItem: (id: string) => boolean;
    clearWishlist: () => void;
    mergeGuestWishlist: () => Promise<void>;
}

export const useWishlistStore = create<WishlistState>()(
    persist(
        (set, get) => ({
            items: [],
            isLoading: false,

            fetchWishlist: async () => {
                const { isAuthenticated } = useAuthStore.getState();
                if (!isAuthenticated) return;
                set({ isLoading: true });
                try {
                    const res = await wishlistApi.get();
                    const products: Product[] = res.products || [];
                    set({ items: products });
                } catch (err) {
                    console.error('[WishlistStore] fetchWishlist failed:', err);
                } finally {
                    set({ isLoading: false });
                }
            },

            toggleItem: async (product) => {
                const { isAuthenticated } = useAuthStore.getState();
                const items = get().items;
                const exists = items.some(p => p._id === product._id);

                // Optimistic update
                set({
                    items: exists
                        ? items.filter(p => p._id !== product._id)
                        : [...items, product]
                });

                if (isAuthenticated) {
                    try {
                        if (exists) {
                            await wishlistApi.remove(product._id);
                        } else {
                            await wishlistApi.add(product._id);
                        }
                    } catch (err) {
                        console.error('[WishlistStore] toggleItem failed:', err);
                        // Revert on failure
                        set({ items });
                    }
                }
            },

            hasItem: (id) => get().items.some(p => p._id === id),

            clearWishlist: () => set({ items: [] }),

            mergeGuestWishlist: async () => {
                const { isAuthenticated } = useAuthStore.getState();
                if (!isAuthenticated) return;
                const items = get().items;
                if (items.length === 0) return;
                try {
                    await wishlistApi.merge(items.map(p => p._id));
                    await get().fetchWishlist(); // refresh from server
                } catch (err) {
                    console.error('[WishlistStore] mergeGuestWishlist failed:', err);
                }
            },
        }),
        {
            name: 'heritage-wishlist',
            partialize: (state) => ({ items: state.items }),
        }
    )
);
