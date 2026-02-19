export type UserRole = 'customer' | 'product_manager' | 'order_manager' | 'root_admin';

export interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  phoneNumber?: string;
  isVerified: boolean;
  defaultAddress?: Address;
}

export interface Address {
  address: string;
  city: string;
  state: string;
  zipCode: string;
}
