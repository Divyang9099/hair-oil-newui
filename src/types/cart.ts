import { Product } from './product';

export interface CartItem {
    product: Product | string;
    quantity: number;
    _id?: string;
}

export interface Cart {
    _id: string;
    user: string;
    items: CartItem[];
    createdAt: string;
    updatedAt: string;
}
