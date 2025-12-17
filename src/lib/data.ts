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
    ingredients: '120g Dark Chocolate\n60g Unsalted Butter\n2 Eggs\n30g Sugar\n15g All-purpose Flour',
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
    ingredients: '900g Cream Cheese\n200g Sugar\n180g Graham Cracker Crumbs\n115g Melted Butter\n450g Fresh Strawberries',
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
    ingredients: '4 Salmon Fillets\n30ml Olive Oil\n1 Lemon\n15g Fresh Dill\n5g Salt and Pepper',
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
    ingredients: '400g Spaghetti\n150g Pancetta or Guanciale\n4 Large Egg Yolks\n50g Pecorino Romano Cheese\n5g Black Pepper',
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
    ingredients: '24 Ladyfinger Cookies\n500g Mascarpone Cheese\n240ml Espresso\n4 Large Egg Yolks\n100g Sugar\n15g Cocoa Powder',
    instructions: '1. Whisk egg yolks and sugar. Fold in mascarpone.\n2. Dip ladyfingers in espresso and layer in a dish.\n3. Spread half the mascarpone mixture over the ladyfingers.\n4. Repeat layers.\n5. Refrigerate for at least 4 hours. Dust with cocoa powder before serving.'
  },
  {
    name: 'Classic Pancake',
    description: 'Fluffy and golden-brown pancakes, a perfect start to any morning. Serve with maple syrup and your favorite toppings.',
    source: 'Home Kitchen',
    imageUrl: findImage('product-6').imageUrl,
    imageHint: 'pancakes stack',
    featured: false,
    category: 'Dessert',
    ingredients: '150g All-purpose Flour\n15g Sugar\n7g Baking Powder\n2g Salt\n240ml Milk\n1 Egg\n30g Melted Butter',
    instructions: '1. In a large bowl, whisk together flour, sugar, baking powder, and salt.\n2. In a separate bowl, whisk together milk, egg, and melted butter.\n3. Pour the wet ingredients into the dry ingredients and stir until just combined.\n4. Heat a lightly oiled griddle or frying pan over medium-high heat.\n5. Pour or scoop the batter onto the griddle, using approximately 1/4 cup for each pancake.\n6. Cook until bubbles form and the edges are dry, about 2-3 minutes. Flip and cook until browned on the other side.\n7. Serve hot with maple syrup, butter, and fresh berries.'
  }
];
