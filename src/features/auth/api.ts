/**
 * features/auth/api.ts
 * All auth-related API calls. Matches backend /api/user routes exactly.
 *
 * Backend endpoints:
 *   POST /user/register          { name, email, password }
 *   POST /user/verify-otp        { email, otp }
 *   POST /user/login             { email, password } → { token, user:{id,name,email} }
 *   POST /user/resend-otp        { email }
 *   POST /user/forgot-password   { email }
 *   POST /user/reset-password    { email, otp, newPassword }
 *   GET  /user/profile           (auth required)
 *   PUT  /user/profile           { name?, phone?, defaultAddress? }
 */
import { userAxios } from '@/services/userAxios';

export const authApi = {
    register: (data: { name: string; email: string; password: string }) =>
        userAxios.post('/user/register', data) as Promise<any>,

    verifyOtp: (data: { email: string; otp: string }) =>
        userAxios.post('/user/verify-otp', data) as Promise<any>,

    login: (data: { email: string; password: string }) =>
        userAxios.post('/user/login', data) as Promise<any>,

    resendOtp: (email: string) =>
        userAxios.post('/user/resend-otp', { email }) as Promise<any>,

    forgotPassword: (email: string) =>
        userAxios.post('/user/forgot-password', { email }) as Promise<any>,

    resetPassword: (data: { email: string; otp: string; newPassword: string }) =>
        userAxios.post('/user/reset-password', data) as Promise<any>,

    me: () =>
        userAxios.get('/user/profile') as Promise<any>,

    updateProfile: (data: { name?: string; phoneNumber?: string; defaultAddress?: any }) =>
        userAxios.put('/user/profile', data) as Promise<any>,
};
