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
    ingredients: [
        { "id": "1", "name": "Cream Cheese", "quantity": 900, "unit": "g" },
        { "id": "2", "name": "Sugar", "quantity": 200, "unit": "g" },
        { "id": "3", "name": "Graham Cracker Crumbs", "quantity": 180, "unit": "g" },
        { "id": "4", "name": "Melted Butter", "quantity": 115, "unit": "g" },
        { "id": "5", "name": "Fresh Strawberries", "quantity": 450, "unit": "g" }
    ],
    instructions: '1. Mix graham cracker crumbs and melted butter. Press into a springform pan.\n2. Beat cream cheese and sugar until smooth. Pour over crust.\n3. Bake at 160°C (325°F) for 55 minutes.\n4. Let cool, then refrigerate for at least 4 hours.\n5. Top with fresh strawberries before serving.'
  },
  {
    name: 'Grilled Salmon',
    description: 'A simple yet elegant dish of salmon fillets grilled to perfection with a lemon-dill sauce.',
    source: 'Food & Wine',
    imageUrl: findImage('product-3').imageUrl,
    imageHint: findImage('product-3').imageHint,
    featured: true,
    category: 'Main Course',
    ingredients: [
        { "id": "1", "name": "Salmon Fillet", "quantity": 4, "unit": "pcs" },
        { "id": "2", "name": "Olive Oil", "quantity": 30, "unit": "ml" },
        { "id": "3", "name": "Lemon", "quantity": 1, "unit": "pcs" },
        { "id": "4", "name": "Fresh Dill", "quantity": 15, "unit": "g" },
        { "id": "5", "name": "Salt and Pepper", "quantity": 5, "unit": "g" }
    ],
    instructions: '1. Preheat grill to medium-high.\n2. Brush salmon with olive oil and season with salt and pepper.\n3. Grill for 6-8 minutes per side, or until cooked through.\n4. Serve with a squeeze of lemon and fresh dill.'
  },
  {
    name: 'Spaghetti Carbonara',
    description: 'A classic Roman pasta dish made with eggs, hard cheese, cured pork, and black pepper.',
    source: 'Saveur',
    imageUrl: findImage('product-4').imageUrl,
    imageHint: findImage('product-4').imageHint,
    featured: true,
    category: 'Main Course',
    ingredients: [
        { "id": "1", "name": "Spaghetti", "quantity": 400, "unit": "g" },
        { "id": "2", "name": "Pancetta or Guanciale", "quantity": 150, "unit": "g" },
        { "id": "3", "name": "Large Egg Yolks", "quantity": 4, "unit": "pcs" },
        { "id": "4", "name": "Pecorino Romano Cheese", "quantity": 50, "unit": "g" },
        { "id": "5", "name": "Black Pepper", "quantity": 5, "unit": "g" }
    ],
    instructions: '1. Cook spaghetti according to package directions.\n2. Sauté pancetta until crisp.\n3. Whisk egg yolks, cheese, and pepper.\n4. Drain pasta, reserving some pasta water. Combine pasta with pancetta. Off heat, stir in egg mixture, adding pasta water to create a creamy sauce.'
  },
  {
    name: 'Tiramisu',
    description: 'A coffee-flavoured Italian dessert. It is made of ladyfingers dipped in coffee, layered with a whipped mixture of eggs, sugar, and mascarpone cheese, flavoured with cocoa.',
    source: 'Epicurious',
    imageUrl: findImage('product-5').imageUrl,
    imageHint: findImage('product-5').imageHint,
    featured: false,
    category: 'Dessert',
    ingredients: [
        { "id": "1", "name": "Ladyfinger Cookies", "quantity": 24, "unit": "pcs" },
        { "id": "2", "name": "Mascarpone Cheese", "quantity": 500, "unit": "g" },
        { "id": "3", "name": "Espresso", "quantity": 240, "unit": "ml" },
        { "id": "4", "name": "Large Egg Yolks", "quantity": 4, "unit": "pcs" },
        { "id": "5", "name": "Sugar", "quantity": 100, "unit": "g" },
        { "id": "6", "name": "Cocoa Powder", "quantity": 15, "unit": "g" }
    ],
    instructions: '1. Whisk egg yolks and sugar. Fold in mascarpone.\n2. Dip ladyfingers in espresso and layer in a dish.\n3. Spread half the mascarpone mixture over the ladyfingers.\n4. Repeat layers.\n5. Refrigerate for at least 4 hours. Dust with cocoa powder before serving.'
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
