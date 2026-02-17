export type UserRole = 'customer' | 'product_manager' | 'order_manager' | 'root_admin';

export interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  isVerified: boolean;
  addresses: Address[];
}

export interface Address {
  _id?: string;
  type: 'home' | 'office';
  street: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}
