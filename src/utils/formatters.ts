/**
 * utils/formatters.ts
 * Pure formatting functions — no side effects.
 */

/** Format a number as Indian Rupee */
export const formatPrice = (amount: number): string =>
    `₹${amount.toLocaleString('en-IN')}`;

/** Format a date string to readable format */
export const formatDate = (dateString: string): string =>
    new Date(dateString).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

/** Truncate text to a given length */
export const truncate = (text: string, maxLength = 100): string =>
    text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;

/** Get first image URL from a product's images array */
export const getProductImage = (images: string[] | undefined, fallback = 'https://via.placeholder.com/400'): string =>
    images?.[0] || fallback;

/** Get order status color classes */
export const getOrderStatusColor = (status: string): string => {
    const map: Record<string, string> = {
        Delivered: 'bg-emerald-50 text-emerald-700',
        Shipped: 'bg-sky-50 text-sky-700',
        Processing: 'bg-amber-50 text-amber-700',
        Cancelled: 'bg-red-50 text-red-700',
        Pending: 'bg-gray-50 text-gray-600',
    };
    return map[status] || 'bg-gray-50 text-gray-600';
};
