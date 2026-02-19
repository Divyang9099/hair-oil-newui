/**
 * services/interceptors.ts — DEPRECATED
 *
 * Interceptors are now built into userAxios and adminAxios directly.
 * This file is kept as a no-op to avoid breaking any stale imports.
 *
 * @deprecated No longer needed. Interceptors live in userAxios.ts / adminAxios.ts.
 */
export const setupInterceptors = () => {
    // no-op — interceptors are registered in userAxios.ts and adminAxios.ts
};
