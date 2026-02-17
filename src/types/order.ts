export type OrderStatus = 'PLACED' | 'CONFIRMED' | 'PACKED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';

export interface OrderItem {
    product: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
}

export interface Order {
    _id: string;
    orderId: string;
    user: string;
    items: OrderItem[];
    subtotal: number;
    shipping: number;
    discount: number;
    total: number;
    status: OrderStatus;
    paymentMethod: 'CARD' | 'COD' | 'UPI';
    paymentStatus: 'PENDING' | 'PAID' | 'FAILED';
    shippingAddress: any;
    createdAt: string;
}
