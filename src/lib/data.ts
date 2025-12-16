import { type Product } from './types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => {
    const image = PlaceHolderImages.find(img => img.id === id);
    if (!image) {
        // Provide a default placeholder if an image is not found
        return { imageUrl: "https://picsum.photos/seed/default/400/500", imageHint: "food placeholder" };
    }
    return { imageUrl: image.imageUrl, imageHint: image.imageHint };
};

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Chocolate Lava Cake',
    source: 'Gourmet Magazine',
    price: 15.99,
    imageUrl: findImage('product-1').imageUrl,
    imageHint: findImage('product-1').imageHint,
    featured: false,
    category: 'Dessert',
  },
  {
    id: '2',
    name: 'Strawberry Cheesecake',
    source: 'Bon Appétit',
    price: 12.50,
    imageUrl: findImage('product-2').imageUrl,
    imageHint: findImage('product-2').imageHint,
    featured: false,
    category: 'Dessert',
  },
  {
    id: '3',
    name: 'Grilled Salmon',
    source: 'Food & Wine',
    price: 25.00,
    imageUrl: findImage('product-3').imageUrl,
    imageHint: findImage('product-3').imageHint,
    featured: true,
    category: 'Main Course',
  },
  {
    id: '4',
    name: 'Spaghetti Carbonara',
    source: 'Saveur',
    price: 18.00,
    imageUrl: findImage('product-4').imageUrl,
    imageHint: findImage('product-4').imageHint,
    featured: true,
    category: 'Main Course',
  },
  {
    id: '5',
    name: 'Tiramisu',
    source: 'Epicurious',
    price: 10.00,
    imageUrl: findImage('product-5').imageUrl,
    imageHint: findImage('product-5').imageHint,
    featured: false,
    category: 'Dessert',
  },
];
