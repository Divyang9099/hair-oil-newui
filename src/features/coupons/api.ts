/**
 * features/coupons/api.ts
 * Coupon validation API — uses userAxios (requires user JWT).
 *
 * Backend endpoint:
 *   POST /user/coupons/validate  { code, orderAmount } → { discountAmount, ... }
 */
import { userAxios } from '@/services/userAxios';

export interface CouponValidatePayload {
    code: string;
    orderAmount: number;
}

export interface CouponValidateResponse {
    discountAmount: number;
    discountType: 'PERCENTAGE' | 'FLAT';
    discountValue: number;
    code: string;
}

export const couponsApi = {
    validate: (data: CouponValidatePayload) =>
        userAxios.post('/user/coupons/validate', data) as Promise<CouponValidateResponse>,
};
