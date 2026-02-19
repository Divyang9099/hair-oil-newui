/**
 * features/orders/api.ts
 * All user order-related API calls. Uses userAxios (requires user JWT).
 *
 * Backend routes (all require userAuth middleware):
 *   POST   /user/orders            { shippingInfo, phoneNumber, paymentMethod?, couponCode? }
 *   GET    /user/orders
 *   GET    /user/orders/:id
 *   PUT    /user/orders/:id/cancel
 */
import { userAxios } from '@/services/userAxios';

export interface ShippingInfo {
    address: string;
    city: string;
    state: string;
    zipCode: string;
}

export interface PlaceOrderPayload {
    shippingInfo: ShippingInfo;
    phoneNumber: string;
    paymentMethod?: 'COD' | 'CARD';
    couponCode?: string;
}

export const ordersApi = {
    place: (data: PlaceOrderPayload) =>
        userAxios.post('/user/orders', data) as Promise<any>,

    getAll: () =>
        userAxios.get('/user/orders') as Promise<any>,

    getById: (id: string) =>
        userAxios.get(`/user/orders/${id}`) as Promise<any>,

    cancel: (id: string) =>
        userAxios.put(`/user/orders/${id}/cancel`) as Promise<any>,
};
