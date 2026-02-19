/**
 * features/products/api.ts
 * All product-related API calls.
 * GET endpoints are public — still use userAxios (no token needed for public routes).
 * POST/PUT/DELETE require admin JWT — handled by adminAxios in features/admin/api.ts.
 */
import { userAxios } from '@/services/userAxios';
import type { Product } from '@/types';

export interface ProductsResponse {
    products: Product[];
    total: number;
    page: number;
    pages: number;
}

export interface ProductFilters {
    page?: number;
    limit?: number;
    category?: string;
    sort?: string;
    search?: string;
    isBestSeller?: boolean;
    minPrice?: number;
    maxPrice?: number;
}

export const productsApi = {
    getAll: (params?: ProductFilters) =>
        userAxios.get('/products', { params }) as Promise<ProductsResponse>,

    getById: (id: string) =>
        userAxios.get(`/products/${id}`) as Promise<Product>,

    getFeatured: () =>
        userAxios.get('/products', {
            params: { limit: 4, sort: '-createdAt', isBestSeller: true }
        }) as Promise<ProductsResponse>,
};
