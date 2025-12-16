import { type Product } from './types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => {
    const image = PlaceHolderImages.find(img => img.id === id);
    if (!image) {
        // Provide a default placeholder if an image is not found
        return { imageUrl: "https://picsum.photos/seed/default/400/500", imageHint: "furniture placeholder" };
    }
    return { imageUrl: image.imageUrl, imageHint: image.imageHint };
};

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Astra Mordan Chair',
    brand: 'Roche Bobois',
    price: 200.99,
    imageUrl: findImage('product-1').imageUrl,
    imageHint: findImage('product-1').imageHint,
    featured: false,
    category: 'Chair',
  },
  {
    id: '2',
    name: 'Luxury Mordan Chair',
    brand: 'Poliform',
    price: 100.60,
    imageUrl: findImage('product-2').imageUrl,
    imageHint: findImage('product-2').imageHint,
    featured: false,
    category: 'Chair',
  },
  {
    id: '3',
    name: 'Modern Chair',
    brand: 'Boca Do Lobo',
    price: 100.00,
    imageUrl: findImage('product-3').imageUrl,
    imageHint: findImage('product-3').imageHint,
    featured: true,
    category: 'Chair',
  },
  {
    id: '4',
    name: 'Minimalist Chair',
    brand: 'Arper',
    price: 150.00,
    imageUrl: findImage('product-4').imageUrl,
    imageHint: findImage('product-4').imageHint,
    featured: true,
    category: 'Chair',
  },
  {
    id: '5',
    name: 'Stylish Lamp',
    brand: 'Flos',
    price: 80.00,
    imageUrl: findImage('product-5').imageUrl,
    imageHint: findImage('product-5').imageHint,
    featured: false,
    category: 'Lamp',
  },
];