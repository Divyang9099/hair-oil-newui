/**
 * features/cart/api.ts
 * All cart-related API calls. Uses userAxios (requires user JWT).
 *
 * Backend routes (all require userAuth middleware):
 *   GET    /cart
 *   POST   /cart/add           { productId, quantity }
 *   PUT    /cart/update        { productId, quantity }
 *   DELETE /cart/remove/:id
 *   DELETE /cart/clear
 *   POST   /cart/merge         { items: [{product, quantity}] }
 */
import { userAxios } from '@/services/userAxios';

export const cartApi = {
    get: () =>
        userAxios.get('/cart') as Promise<any>,

    add: (productId: string, quantity: number) =>
        userAxios.post('/cart/add', { productId, quantity }) as Promise<any>,

    update: (productId: string, quantity: number) =>
        userAxios.put('/cart/update', { productId, quantity }) as Promise<any>,

    remove: (productId: string) =>
        userAxios.delete(`/cart/remove/${productId}`) as Promise<any>,

    clear: () =>
        userAxios.delete('/cart/clear') as Promise<any>,

    merge: (items: { product: string; quantity: number }[]) =>
        userAxios.post('/cart/merge', { items }) as Promise<any>,
};
