import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product } from '@/types';

interface CartState {
    items: CartItem[];
    addItem: (product: Product, quantity?: number) => void;
    removeItem: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
    totalItems: number;
    totalPrice: number;
}

// Helper to calculate totals
const calcTotals = (items: CartItem[]) => {
    const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
    const totalPrice = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
    return { totalItems, totalPrice };
};

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],
            totalItems: 0,
            totalPrice: 0,
            addItem: (product, quantity = 1) => {
                const items = get().items;
                const existing = items.find(i => i.product._id === product._id);
                let newItems;
                if (existing) {
                    newItems = items.map(i =>
                        i.product._id === product._id
                            ? { ...i, quantity: i.quantity + quantity }
                            : i
                    );
                } else {
                    newItems = [...items, { product, quantity }];
                }
                set({ items: newItems, ...calcTotals(newItems) });
            },
            removeItem: (productId) => {
                const newItems = get().items.filter(i => i.product._id !== productId);
                set({ items: newItems, ...calcTotals(newItems) });
            },
            updateQuantity: (productId, quantity) => {
                if (quantity < 1) return;
                const newItems = get().items.map(i =>
                    i.product._id === productId ? { ...i, quantity } : i
                );
                set({ items: newItems, ...calcTotals(newItems) });
            },
            clearCart: () => set({ items: [], totalItems: 0, totalPrice: 0 }),
        }),
        { name: 'heritage-cart' }
    )
);
