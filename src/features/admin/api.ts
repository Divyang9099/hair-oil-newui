/**
 * features/admin/api.ts
 * All admin-related API calls. Uses adminAxios (injects admin JWT only).
 *
 * Backend routes:
 *   POST   /admin/login
 *   GET    /admin/all                  ROOT_ADMIN only
 *   POST   /admin/create               ROOT_ADMIN only
 *   POST   /admin/forgot-password
 *   POST   /admin/reset-password
 *
 *   GET    /admin/orders               ROOT_ADMIN | ORDER_MANAGER
 *   PUT    /admin/orders/:id/status    ROOT_ADMIN | ORDER_MANAGER
 *   DELETE /admin/orders/:id/cancel    ROOT_ADMIN | ORDER_MANAGER
 *
 *   POST   /admin/coupons              ROOT_ADMIN only
 *   GET    /admin/coupons              ROOT_ADMIN only
 *   PATCH  /admin/coupons/:id          ROOT_ADMIN only
 *   DELETE /admin/coupons/:id          ROOT_ADMIN only
 *
 *   POST   /admin/requests/submit      Any admin
 *   GET    /admin/requests/pending     ROOT_ADMIN only
 *   PATCH  /admin/requests/approve/:id ROOT_ADMIN only
 *   PATCH  /admin/requests/reject/:id  ROOT_ADMIN only
 *
 *   POST   /products                   PRODUCT_MANAGER | ROOT_ADMIN (multipart)
 *   PUT    /products/:id               PRODUCT_MANAGER | ROOT_ADMIN (multipart)
 *   DELETE /products/:id               PRODUCT_MANAGER | ROOT_ADMIN
 *
 *   POST   /categories                 ROOT_ADMIN | PRODUCT_MANAGER
 *   GET    /categories
 *   PUT    /categories/:id             ROOT_ADMIN | PRODUCT_MANAGER
 *   DELETE /categories/:id             ROOT_ADMIN | PRODUCT_MANAGER
 */
import { adminAxios } from '@/services/adminAxios';

export const adminApi = {
    // ─── Admin Auth ──────────────────────────────────────────────────────────
    login: (data: { email: string; password: string }) =>
        adminAxios.post('/admin/login', data) as Promise<any>,

    forgotPassword: (email: string) =>
        adminAxios.post('/admin/forgot-password', { email }) as Promise<any>,

    resetPassword: (data: { email: string; otp: string; newPassword: string }) =>
        adminAxios.post('/admin/reset-password', data) as Promise<any>,

    // ─── Admin Management (ROOT_ADMIN only) ──────────────────────────────────
    getAllAdmins: () =>
        adminAxios.get('/admin/all') as Promise<any>,

    createAdmin: (data: { name: string; email: string; password: string; role: string }) =>
        adminAxios.post('/admin/create', data) as Promise<any>,

    // ─── Products ─────────────────────────────────────────────────────────────
    createProduct: (data: FormData) =>
        adminAxios.post('/products', data, {
            headers: { 'Content-Type': 'multipart/form-data' }
        }) as Promise<any>,

    updateProduct: (id: string, data: FormData) =>
        adminAxios.put(`/products/${id}`, data, {
            headers: { 'Content-Type': 'multipart/form-data' }
        }) as Promise<any>,

    deleteProduct: (id: string) =>
        adminAxios.delete(`/products/${id}`) as Promise<any>,

    getProducts: (params?: { page?: number; limit?: number; search?: string; category?: string; stock?: string; adminView?: boolean }) =>
        adminAxios.get('/products', { params }) as Promise<any>,

    // ─── Categories ───────────────────────────────────────────────────────────
    getCategories: () =>
        adminAxios.get('/categories') as Promise<any>,

    createCategory: (data: { name: string; description?: string }) =>
        adminAxios.post('/categories', data) as Promise<any>,

    updateCategory: (id: string, data: { name?: string; description?: string }) =>
        adminAxios.put(`/categories/${id}`, data) as Promise<any>,

    deleteCategory: (id: string) =>
        adminAxios.delete(`/categories/${id}`) as Promise<any>,

    // ─── Orders ───────────────────────────────────────────────────────────────
    getAllOrders: (params?: { page?: number; status?: string }) =>
        adminAxios.get('/admin/orders', { params }) as Promise<any>,

    updateOrderStatus: (id: string, status: string) =>
        adminAxios.put(`/admin/orders/${id}/status`, { status }) as Promise<any>,

    cancelOrder: (id: string) =>
        adminAxios.delete(`/admin/orders/${id}/cancel`) as Promise<any>,

    // ─── Coupons (ROOT_ADMIN only) ────────────────────────────────────────────
    createCoupon: (data: {
        code: string;
        discountType: 'PERCENTAGE' | 'FLAT';
        discountValue: number;
        expiresAt: string;
        usageLimit?: number;
    }) =>
        adminAxios.post('/admin/coupons', data) as Promise<any>,

    getAllCoupons: () =>
        adminAxios.get('/admin/coupons') as Promise<any>,

    updateCoupon: (id: string, data: Partial<{
        isActive: boolean;
        expiresAt: string;
        usageLimit: number;
    }>) =>
        adminAxios.patch(`/admin/coupons/${id}`, data) as Promise<any>,

    deleteCoupon: (id: string) =>
        adminAxios.delete(`/admin/coupons/${id}`) as Promise<any>,

    // ─── Action Requests ──────────────────────────────────────────────────────
    submitRequest: (data: { action: string; targetId: string; targetType: 'PRODUCT' | 'CATEGORY'; newData?: any; reason: string }) =>
        adminAxios.post('/admin/requests/submit', data) as Promise<any>,

    getPendingRequests: () =>
        adminAxios.get('/admin/requests/pending') as Promise<any>,

    approveRequest: (id: string) =>
        adminAxios.patch(`/admin/requests/approve/${id}`) as Promise<any>,

    rejectRequest: (id: string) =>
        adminAxios.patch(`/admin/requests/reject/${id}`) as Promise<any>,
};
