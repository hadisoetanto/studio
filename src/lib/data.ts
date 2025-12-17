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

// This data is now used to seed the database for new users, but is not the primary source of truth.
export const INITIAL_PRODUCTS: Omit<Product, 'id'>[] = [
  {
    name: 'Chocolate Lava Cake',
    source: 'Gourmet Magazine',
    imageUrl: findImage('product-1').imageUrl,
    imageHint: findImage('product-1').imageHint,
    featured: false,
    category: 'Dessert',
  },
  {
    name: 'Strawberry Cheesecake',
    source: 'Bon Appétit',
    imageUrl: findImage('product-2').imageUrl,
    imageHint: findImage('product-2').imageHint,
    featured: false,
    category: 'Dessert',
  },
  {
    name: 'Grilled Salmon',
    source: 'Food & Wine',
    imageUrl: findImage('product-3').imageUrl,
    imageHint: findImage('product-3').imageHint,
    featured: true,
    category: 'Main Course',
  },
  {
    name: 'Spaghetti Carbonara',
    source: 'Saveur',
    imageUrl: findImage('product-4').imageUrl,
    imageHint: findImage('product-4').imageHint,
    featured: true,
    category: 'Main Course',
  },
  {
    name: 'Tiramisu',
    source: 'Epicurious',
    imageUrl: findImage('product-5').imageUrl,
    imageHint: findImage('product-5').imageHint,
    featured: false,
    category: 'Dessert',
  },
];
