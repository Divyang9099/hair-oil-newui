/**
 * features/wishlist/api.ts
 * Wishlist API — uses userAxios (requires user JWT).
 *
 * Backend routes (all require userAuth middleware):
 *   GET    /wishlist
 *   POST   /wishlist/add           { productId }
 *   DELETE /wishlist/remove/:id
 *   POST   /wishlist/merge         { productIds: string[] }
 */
import { userAxios } from '@/services/userAxios';

export const wishlistApi = {
    get: () =>
        userAxios.get('/wishlist') as Promise<any>,

    add: (productId: string) =>
        userAxios.post('/wishlist/add', { productId }) as Promise<any>,

    remove: (productId: string) =>
        userAxios.delete(`/wishlist/remove/${productId}`) as Promise<any>,

    merge: (productIds: string[]) =>
        userAxios.post('/wishlist/merge', { productIds }) as Promise<any>,
};
