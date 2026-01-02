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
    cookingTime: 15,
    ingredients: [],
    instructions: [
        'Preheat oven to 200°C (400°F).',
        'Melt chocolate and butter together.',
        'Whisk eggs and sugar, then fold in chocolate mixture and flour.',
        'Pour into greased ramekins and bake for 12-15 minutes.'
    ],
    createdAt: new Date('2023-01-01T10:00:00Z'),
  },
  {
    name: 'Strawberry Cheesecake',
    description: 'Creamy, rich cheesecake with a graham cracker crust, topped with fresh strawberries.',
    source: 'Bon Appétit',
    imageUrl: findImage('product-2').imageUrl,
    imageHint: findImage('product-2').imageHint,
    featured: false,
    category: 'Dessert',
    cookingTime: 60,
    ingredients: [],
    instructions: [
        'Mix graham cracker crumbs and melted butter. Press into a springform pan.',
        'Beat cream cheese and sugar until smooth. Pour over crust.',
        'Bake at 160°C (325°F) for 55 minutes.',
        'Let cool, then refrigerate for at least 4 hours.',
        'Top with fresh strawberries before serving.'
    ],
    createdAt: new Date('2023-01-02T11:00:00Z'),
  },
  {
    name: 'Grilled Salmon',
    description: 'A simple yet elegant dish of salmon fillets grilled to perfection with a lemon-dill sauce.',
    source: 'Food & Wine',
    imageUrl: findImage('product-3').imageUrl,
    imageHint: findImage('product-3').imageHint,
    featured: true,
    category: 'Main Course',
    cookingTime: 10,
    ingredients: [],
    instructions: [
        'Preheat grill to medium-high.',
        'Brush salmon with olive oil and season with salt and pepper.',
        'Grill for 6-8 minutes per side, or until cooked through.',
        'Serve with a squeeze of lemon and fresh dill.'
    ],
    createdAt: new Date('2023-01-03T12:00:00Z'),
  },
  {
    name: 'Spaghetti Carbonara',
    description: 'A classic Roman pasta dish made with eggs, hard cheese, cured pork, and black pepper.',
    source: 'Saveur',
    imageUrl: findImage('product-4').imageUrl,
    imageHint: findImage('product-4').imageHint,
    featured: true,
    category: 'Main Course',
    cookingTime: 20,
    ingredients: [],
    instructions: [
        'Cook spaghetti according to package directions.',
        'Sauté pancetta until crisp.',
        'Whisk egg yolks, cheese, and pepper.',
        'Drain pasta, reserving some pasta water. Combine pasta with pancetta. Off heat, stir in egg mixture, adding pasta water to create a creamy sauce.'
    ],
    createdAt: new Date('2023-01-04T13:00:00Z'),
  },
  {
    name: 'Tiramisu',
    description: 'A coffee-flavoured Italian dessert. It is made of ladyfingers dipped in coffee, layered with a whipped mixture of eggs, sugar, and mascarpone cheese, flavoured with cocoa.',
    source: 'Epicurious',
    imageUrl: findImage('product-5').imageUrl,
    imageHint: findImage('product-5').imageHint,
    featured: false,
    category: 'Dessert',
    cookingTime: 20,
    ingredients: [],
    instructions: [
        'Whisk egg yolks and sugar. Fold in mascarpone.',
        'Dip ladyfingers in espresso and layer in a dish.',
        'Spread half the mascarpone mixture over the ladyfingers.',
        'Repeat layers.',
        'Refrigerate for at least 4 hours. Dust with cocoa powder before serving.'
    ],
    createdAt: new Date('2023-01-05T14:00:00Z'),
  },
  {
    name: 'Classic Pancake',
    description: 'Fluffy and golden-brown pancakes, a perfect start to any morning. Serve with maple syrup and your favorite toppings.',
    source: 'Home Kitchen',
    imageUrl: findImage('product-6').imageUrl,
    imageHint: 'pancakes stack',
    featured: false,
    category: 'Dessert',
    cookingTime: 15,
    ingredients: [],
    instructions: [
        'In a large bowl, whisk together flour, sugar, baking powder, and salt.',
        'In a separate bowl, whisk together milk, egg, and melted butter.',
        'Pour the wet ingredients into the dry ingredients and stir until just combined.',
        'Heat a lightly oiled griddle or frying pan over medium-high heat.',
        'Pour or scoop the batter onto the griddle, using approximately 1/4 cup for each pancake.',
        'Cook until bubbles form and the edges are dry, about 2-3 minutes. Flip and cook until browned on the other side.',
        'Serve hot with maple syrup, butter, and fresh berries.'
    ],
    createdAt: new Date('2023-01-06T15:00:00Z'),
  }
];
