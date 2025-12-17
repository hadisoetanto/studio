import { type Product, type RecipeIngredient } from './types';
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
    description: 'A decadent chocolate cake with a gooey, molten center. The ultimate dessert for chocolate lovers.',
    source: 'Gourmet Magazine',
    imageUrl: findImage('product-1').imageUrl,
    imageHint: findImage('product-1').imageHint,
    featured: false,
    category: 'Dessert',
    ingredients: [
      { id: '1', name: 'Dark Chocolate', quantity: 120, unit: 'g' },
      { id: '2', name: 'Unsalted Butter', quantity: 60, unit: 'g' },
      { id: '3', name: 'Egg', quantity: 2, unit: 'pcs' },
      { id: '4', name: 'Sugar', quantity: 30, unit: 'g' },
      { id: '5', name: 'All-purpose Flour', quantity: 15, unit: 'g' }
    ],
    instructions: '1. Preheat oven to 200°C (400°F).\n2. Melt chocolate and butter together.\n3. Whisk eggs and sugar, then fold in chocolate mixture and flour.\n4. Pour into greased ramekins and bake for 12-15 minutes.'
  },
  {
    name: 'Strawberry Cheesecake',
    description: 'Creamy, rich cheesecake with a graham cracker crust, topped with fresh strawberries.',
    source: 'Bon Appétit',
    imageUrl: findImage('product-2').imageUrl,
    imageHint: findImage('product-2').imageHint,
    featured: false,
    category: 'Dessert',
    ingredients: 'Not specified',
    instructions: 'Not specified'
  },
  {
    name: 'Grilled Salmon',
    description: 'A simple yet elegant dish of salmon fillets grilled to perfection with a lemon-dill sauce.',
    source: 'Food & Wine',
    imageUrl: findImage('product-3').imageUrl,
    imageHint: findImage('product-3').imageHint,
    featured: true,
    category: 'Main Course',
    ingredients: 'Not specified',
    instructions: 'Not specified'
  },
  {
    name: 'Spaghetti Carbonara',
    description: 'A classic Roman pasta dish made with eggs, hard cheese, cured pork, and black pepper.',
    source: 'Saveur',
    imageUrl: findImage('product-4').imageUrl,
    imageHint: findImage('product-4').imageHint,
    featured: true,
    category: 'Main Course',
    ingredients: 'Not specified',
    instructions: 'Not specified'
  },
  {
    name: 'Tiramisu',
    description: 'A coffee-flavoured Italian dessert. It is made of ladyfingers dipped in coffee, layered with a whipped mixture of eggs, sugar, and mascarpone cheese, flavoured with cocoa.',
    source: 'Epicurious',
    imageUrl: findImage('product-5').imageUrl,
    imageHint: findImage('product-5').imageHint,
    featured: false,
    category: 'Dessert',
    ingredients: 'Not specified',
    instructions: 'Not specified'
  },
  {
    name: 'Classic Pancake',
    description: 'Fluffy and golden-brown pancakes, a perfect start to any morning. Serve with maple syrup and your favorite toppings.',
    source: 'Home Kitchen',
    imageUrl: findImage('product-6').imageUrl,
    imageHint: findImage('product-6').imageHint,
    featured: false,
    category: 'Dessert',
    ingredients: [
      { id: '1', name: 'All-purpose Flour', quantity: 150, unit: 'g' },
      { id: '2', name: 'Sugar', quantity: 15, unit: 'g' },
      { id: '3', name: 'Baking Powder', quantity: 7, unit: 'g' },
      { id: '4', name: 'Salt', quantity: 2, unit: 'g' },
      { id: '5', name: 'Milk', quantity: 240, unit: 'ml' },
      { id: '6', name: 'Egg', quantity: 1, unit: 'pcs' },
      { id: '7', name: 'Melted Butter', quantity: 30, unit: 'g' }
    ],
    instructions: '1. In a large bowl, whisk together flour, sugar, baking powder, and salt.\n2. In a separate bowl, whisk together milk, egg, and melted butter.\n3. Pour the wet ingredients into the dry ingredients and stir until just combined.\n4. Heat a lightly oiled griddle or frying pan over medium-high heat.\n5. Pour or scoop the batter onto the griddle, using approximately 1/4 cup for each pancake.\n6. Cook until bubbles form and the edges are dry, about 2-3 minutes. Flip and cook until browned on the other side.\n7. Serve hot with maple syrup, butter, and fresh berries.'
  }
];
