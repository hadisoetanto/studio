import { type Recipe } from './types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => {
    const image = PlaceHolderImages.find(img => img.id === id);
    if (!image) {
        // Fallback for safety, though in a real app this should not happen if data is consistent
        return { imageUrl: "https://picsum.photos/seed/default/600/400", imageHint: "food placeholder" };
    }
    return image;
};


export const INITIAL_RECIPES: Recipe[] = [
  {
    id: '1',
    name: 'Spaghetti Carbonara',
    category: 'Main Course',
    prepTime: '30 mins',
    rating: 4.8,
    servings: 4,
    featured: true,
    imageUrl: findImage('recipe-1').imageUrl,
    imageHint: findImage('recipe-1').imageHint,
    ingredients: [
      { id: 'i1-1', name: 'Spaghetti', quantity: '400g' },
      { id: 'i1-2', name: 'Guanciale', quantity: '150g' },
      { id: 'i1-3', name: 'Egg Yolks', quantity: '4 large' },
      { id: 'i1-4', name: 'Pecorino Romano cheese', quantity: '50g, grated' },
      { id: 'i1-5', name: 'Black pepper', quantity: 'to taste' },
    ],
    instructions: [
      'Cook spaghetti according to package directions.',
      'While pasta is cooking, fry guanciale until crisp.',
      'In a bowl, whisk egg yolks and Pecorino cheese.',
      'Drain pasta, reserving some pasta water. Add pasta to the pan with guanciale.',
      'Remove from heat, pour in egg mixture, and mix quickly. Add pasta water if needed.',
      'Serve immediately with a lot of black pepper.',
    ],
  },
  {
    id: '2',
    name: 'Classic Chocolate Cake',
    category: 'Dessert',
    prepTime: '1 hour',
    rating: 4.9,
    servings: 8,
    featured: true,
    imageUrl: findImage('recipe-3').imageUrl,
    imageHint: findImage('recipe-3').imageHint,
    ingredients: [
      { id: 'i2-1', name: 'All-purpose flour', quantity: '1 3/4 cups' },
      { id: 'i2-2', name: 'Sugar', quantity: '2 cups' },
      { id: 'i2-3', name: 'Cocoa powder', quantity: '3/4 cup' },
      { id: 'i2-4', name: 'Baking soda', quantity: '1 1/2 tsp' },
      { id: 'i2-5', name: 'Eggs', quantity: '2' },
      { id: 'i2-6', name: 'Buttermilk', quantity: '1 cup' },
    ],
    instructions: [
      'Preheat oven to 350°F (175°C). Grease and flour two 9-inch round baking pans.',
      'In a large bowl, stir together the flour, sugar, cocoa, baking soda, baking powder, and salt.',
      'Add the eggs, milk, oil, and vanilla; beat on medium speed for 2 minutes.',
      'Stir in boiling water last. Batter will be thin.',
      'Pour evenly into prepared pans.',
      'Bake 30 to 35 minutes, or until a wooden skewer inserted in the center comes out clean.',
      'Cool completely before frosting.',
    ],
  },
    {
    id: '3',
    name: 'Fluffy Pancakes',
    category: 'Breakfast',
    prepTime: '20 mins',
    rating: 4.6,
    servings: 4,
    featured: true,
    imageUrl: findImage('recipe-7').imageUrl,
    imageHint: findImage('recipe-7').imageHint,
    ingredients: [
      { id: 'i3-1', name: 'Flour', quantity: '1 1/2 cups' },
      { id: 'i3-2', name: 'Baking powder', quantity: '3 1/2 tsp' },
      { id: 'i3-3', name: 'Salt', quantity: '1 tsp' },
      { id: 'i3-4', name: 'White sugar', quantity: '1 tbsp' },
      { id: 'i3-5', name: 'Milk', quantity: '1 1/4 cups' },
      { id: 'i3-6', name: 'Egg', quantity: '1' },
      { id: 'i3-7', name: 'Melted butter', quantity: '3 tbsp' },
    ],
    instructions: [
        'In a large bowl, sift together the flour, baking powder, salt and sugar.',
        'Make a well in the center and pour in the milk, egg and melted butter; mix until smooth.',
        'Heat a lightly oiled griddle or frying pan over medium high heat.',
        'Pour or scoop the batter onto the griddle, using approximately 1/4 cup for each pancake.',
        'Brown on both sides and serve hot.'
    ]
  },
  {
    id: '4',
    name: 'Avocado Toast',
    category: 'Breakfast',
    prepTime: '5 mins',
    rating: 4.5,
    servings: 1,
    featured: false,
    imageUrl: findImage('recipe-4').imageUrl,
    imageHint: findImage('recipe-4').imageHint,
    ingredients: [
      { id: 'i4-1', name: 'Bread slice', quantity: '1' },
      { id: 'i4-2', name: 'Avocado', quantity: '1/2' },
      { id: 'i4-3', name: 'Salt & Pepper', quantity: 'to taste' },
      { id: 'i4-4', name: 'Red pepper flakes', quantity: 'optional' },
    ],
    instructions: [
        'Toast the bread to your liking.',
        'Mash the avocado on the toast.',
        'Season with salt, pepper, and red pepper flakes.'
    ]
  },
  {
    id: '5',
    name: 'Grilled Salmon',
    category: 'Seafood',
    prepTime: '15 mins',
    rating: 4.9,
    servings: 2,
    featured: false,
    imageUrl: findImage('recipe-8').imageUrl,
    imageHint: findImage('recipe-8').imageHint,
    ingredients: [
      { id: 'i5-1', name: 'Salmon fillets', quantity: '2' },
      { id: 'i5-2', name: 'Olive oil', quantity: '1 tbsp' },
      { id: 'i5-3', name: 'Lemon', quantity: '1' },
      { id: 'i5-4', name: 'Dill', quantity: '1 tbsp, chopped' },
    ],
    instructions: [
        'Preheat grill to medium-high heat.',
        'Brush salmon with olive oil and season with salt and pepper.',
        'Grill salmon for 6-8 minutes per side, or until cooked through.',
        'Squeeze lemon juice over the top and sprinkle with dill before serving.'
    ]
  }
];
