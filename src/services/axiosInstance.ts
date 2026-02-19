/**
 * services/axiosInstance.ts — DEPRECATED
 *
 * This file is kept only for backward compatibility with any legacy imports.
 * All new code should use:
 *   - userAxios  from '@/services/userAxios'   (for user/customer API calls)
 *   - adminAxios from '@/services/adminAxios'  (for admin API calls)
 *
 * @deprecated Use userAxios or adminAxios instead.
 */
export { userAxios as default } from './userAxios';
export { userAxios } from './userAxios';
export { adminAxios } from './adminAxios';
