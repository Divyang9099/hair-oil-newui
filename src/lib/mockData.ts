import { Product } from '@/types';

export const mockProduct: Product = {
    _id: '1',
    name: 'Heritage Amla Hair Oil',
    slug: 'heritage-amla-hair-oil',
    description: 'Our signature blend of pure Amla and 7 secret herbs, handcrafted to restore strength and shine. Every bottle is a 21-day ritual of sun-infusion.',
    shortDescription: 'Pure Amla + 7 Herbs. 100% Natural.',
    price: 899,
    salePrice: 799,
    stock: 50,
    images: [
        { url: '/Gemini_Generated_Image_hmsru1hmsru1hmsr.png', alt: 'Main Bottle with Model', isPrimary: true },
        { url: '/Gemini_Generated_Image_qzf1slqzf1slqzf1.png', alt: 'Amla Berries', isPrimary: false },
        { url: '/Gemini_Generated_Image_rwjc18rwjc18rwjc.png', alt: 'Forest Infusion', isPrimary: false },
        { url: '/Gemini_Generated_Image_eiqhpneiqhpneiqh.png', alt: 'Process Ritual', isPrimary: false },
    ],
    ingredients: ['Wild Amla', 'Sacred Turmeric', 'Mountain Neem', 'Bhringraj', 'Brahmi', 'Hibiscus', 'Fenugreek'],
    ingredientImages: [
        '/Gemini_Generated_Image_b8tmhjb8tmhjb8tm.png',
        '/Gemini_Generated_Image_62bc2u62bc2u62bc.png',
        '/Gemini_Generated_Image_gjbbe9gjbbe9gjbb.png',
        '/Gemini_Generated_Image_gcc9jigcc9jigcc9.png'
    ],
    usageImages: [
        '/Gemini_Generated_Image_2gn4mi2gn4mi2gn4.png',
        '/Gemini_Generated_Image_sn2ub8sn2ub8sn2u.png',
        '/Gemini_Generated_Image_uw54efuw54efuw54.png'
    ],
    benefits: [
        'Significant Reduction in Hair Fall',
        'Deep Scalp Nourishment & Cooling',
        'Natural Reversal of Premature Graying',
        'Silky, High-Vibration Shine',
    ],
    category: 'Sacred Rituals',
    averageRating: 4.9,
    reviewCount: 342,
    isBestSeller: true,
};
