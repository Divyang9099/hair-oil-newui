/**
 * utils/constants.ts
 * App-wide constants — single source of truth.
 */

export const APP_NAME = 'Heritage Hair Oil';
export const APP_TAGLINE = 'Ancient Wisdom, Modern Ritual';

export const ROUTES = {
    HOME: '/',
    SHOP: '/shop',
    PRODUCT: (id: string) => `/product/${id}`,
    CART: '/cart',
    WISHLIST: '/wishlist',
    CHECKOUT: '/checkout',
    ORDERS: '/orders',
    LOGIN: '/login',
    REGISTER: '/register',
    VERIFY_OTP: '/verify-otp',
    OUR_STORY: '/our-story',
    INGREDIENTS: '/ingredients',
    ADMIN: '/admin',
} as const;

export const QUERY_KEYS = {
    PRODUCTS: 'products',
    FEATURED_PRODUCTS: 'featured-products',
    PRODUCT: (id: string) => ['product', id],
    ORDERS: 'orders',
    ORDER: (id: string) => ['order', id],
    CART: 'cart',
    USER_PROFILE: 'user-profile',
} as const;

export const PRODUCT_CATEGORIES = [
    'All',
    'Sacred Rituals',
    'Accessories',
    'Bundles',
] as const;

export const SORT_OPTIONS = [
    { value: 'featured', label: 'Featured Order' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Top Rated' },
] as const;
