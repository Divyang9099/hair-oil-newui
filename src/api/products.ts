import api from './index';
import { Product } from '@/types';

export const productApi = {
    getAll: () => api.get<{ products: Product[], total: number }>('/products'),
    getBySlug: (slug: string) => api.get<{ product: Product }>(`/products/${slug}`),
    getFeatured: () => api.get<{ products: Product[] }>('/products/featured'),
};
