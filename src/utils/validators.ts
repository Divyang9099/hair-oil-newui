/**
 * utils/validators.ts
 * Pure validation functions — return error strings or null.
 */

export const validateEmail = (email: string): string | null => {
    if (!email) return 'Email is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Invalid email address';
    return null;
};

export const validatePassword = (password: string): string | null => {
    if (!password) return 'Password is required';
    if (password.length < 8) return 'Password must be at least 8 characters';
    return null;
};

export const validateName = (name: string): string | null => {
    if (!name.trim()) return 'Name is required';
    if (name.trim().length < 2) return 'Name must be at least 2 characters';
    return null;
};

export const validateOtp = (otp: string): string | null => {
    if (!otp) return 'OTP is required';
    if (!/^\d{6}$/.test(otp)) return 'OTP must be 6 digits';
    return null;
};

export const validatePhone = (phone: string): string | null => {
    if (!phone) return 'Phone number is required';
    if (!/^\+?[\d\s-]{10,}$/.test(phone)) return 'Invalid phone number';
    return null;
};
