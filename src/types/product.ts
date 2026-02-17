export interface ProductImage {
    url: string;
    alt: string;
    isPrimary: boolean;
}

export interface Product {
    _id: string;
    name: string;
    slug: string;
    description: string;
    shortDescription: string;
    price: number;
    salePrice?: number;
    stock: number;
    images: ProductImage[];
    thumbnail?: string;
    ingredientImages?: string[];
    usageImages?: string[];
    lifestyleImages?: string[];
    ingredients: string[];
    benefits: string[];
    category: string;
    averageRating: number;
    reviewCount: number;
    isBestSeller: boolean;
}
