/**
 * features/cart/store.ts
 * Zustand cart store — optimistic UI updates + backend sync.
 */
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { cartApi } from './api';
import { useAuthStore } from '@/features/auth/store';
import type { Product } from '@/types';

export interface CartItem {
    product: Product;
    quantity: number;
    _id?: string;
}

interface CartState {
    items: CartItem[];
    totalItems: number;
    totalPrice: number;
    isLoading: boolean;
    fetchCart: () => Promise<void>;
    addItem: (product: Product, quantity?: number) => Promise<void>;
    removeItem: (productId: string) => Promise<void>;
    updateQuantity: (productId: string, quantity: number) => Promise<void>;
    clearCart: () => Promise<void>;
    mergeGuestCart: () => Promise<void>;
}

const calcTotals = (items: CartItem[]) => {
    const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
    const totalPrice = items.reduce((sum, i) => {
        const price = typeof i.product === 'object' ? (i.product.price || 0) : 0;
        return sum + price * i.quantity;
    }, 0);
    return { totalItems, totalPrice };
};

const getProductId = (item: CartItem): string =>
    typeof item.product === 'object' ? item.product._id : (item.product as string);

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],
            totalItems: 0,
            totalPrice: 0,
            isLoading: false,

            fetchCart: async () => {
                const { isAuthenticated } = useAuthStore.getState();
                if (!isAuthenticated) return;
                set({ isLoading: true });
                try {
                    const res = await cartApi.get();
                    const items: CartItem[] = (res.items || []).map((item: any) => ({
                        product: item.product,
                        quantity: item.quantity,
                        _id: item._id,
                    }));
                    set({ items, ...calcTotals(items) });
                } catch (err) {
                    console.error('[CartStore] fetchCart failed:', err);
                } finally {
                    set({ isLoading: false });
                }
            },

            addItem: async (product, quantity = 1) => {
                const { isAuthenticated } = useAuthStore.getState();
                const items = get().items;
                const existing = items.find(i => getProductId(i) === product._id);

                // Optimistic update
                const newItems = existing
                    ? items.map(i => getProductId(i) === product._id
                        ? { ...i, quantity: i.quantity + quantity }
                        : i)
                    : [...items, { product, quantity }];

                set({ items: newItems, ...calcTotals(newItems) });

                if (isAuthenticated) {
                    try {
                        await cartApi.add(product._id, quantity);
                    } catch (err) {
                        console.error('[CartStore] addItem failed:', err);
                        // Revert on failure
                        set({ items, ...calcTotals(items) });
                    }
                }
            },

            removeItem: async (productId) => {
                const { isAuthenticated } = useAuthStore.getState();
                const items = get().items;
                const newItems = items.filter(i => getProductId(i) !== productId);
                set({ items: newItems, ...calcTotals(newItems) });

                if (isAuthenticated) {
                    try {
                        await cartApi.remove(productId);
                    } catch (err) {
                        console.error('[CartStore] removeItem failed:', err);
                        set({ items, ...calcTotals(items) }); // revert
                    }
                }
            },

            updateQuantity: async (productId, quantity) => {
                if (quantity < 1) return;
                const { isAuthenticated } = useAuthStore.getState();
                const items = get().items;
                const newItems = items.map(i =>
                    getProductId(i) === productId ? { ...i, quantity } : i
                );
                set({ items: newItems, ...calcTotals(newItems) });

                if (isAuthenticated) {
                    try {
                        await cartApi.update(productId, quantity);
                    } catch (err) {
                        console.error('[CartStore] updateQuantity failed:', err);
                        set({ items, ...calcTotals(items) }); // revert
                    }
                }
            },

            clearCart: async () => {
                const { isAuthenticated } = useAuthStore.getState();
                set({ items: [], totalItems: 0, totalPrice: 0 });
                if (isAuthenticated) {
                    try {
                        await cartApi.clear();
                    } catch (err) {
                        console.error('[CartStore] clearCart failed:', err);
                    }
                }
            },

            mergeGuestCart: async () => {
                const { isAuthenticated } = useAuthStore.getState();
                if (!isAuthenticated) return;
                const items = get().items;
                if (items.length === 0) return;
                try {
                    await cartApi.merge(items.map(i => ({
                        product: getProductId(i),
                        quantity: i.quantity,
                    })));
                    await get().fetchCart(); // refresh from server
                } catch (err) {
                    console.error('[CartStore] mergeGuestCart failed:', err);
                }
            },
        }),
        {
            name: 'heritage-cart',
            partialize: (state) => ({ items: state.items }), // only persist items
        }
    )
);
