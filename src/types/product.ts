export interface Product {
    _id: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    images: string[];
    category: any; // Populated or ID
    isActive?: boolean;
    createdBy?: any;
    // Optional frontend-specific fields or fields not yet in backend
    shortDescription?: string;
    salePrice?: number;
    thumbnail?: string;
    ingredients?: string[];
    benefits?: string[];
    averageRating?: number;
    reviewCount?: number;
    isBestSeller?: boolean;
}
