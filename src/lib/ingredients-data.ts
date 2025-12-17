import { type Ingredient } from './types';

export const INITIAL_INGREDIENTS: Omit<Ingredient, 'id'>[] = [
    { name: 'Flour', unit: 'g' },
    { name: 'Sugar', unit: 'g' },
    { name: 'Salt', unit: 'g' },
    { name: 'Butter', unit: 'g' },
    { name: 'Egg', unit: 'pcs' },
    { name: 'Milk', unit: 'ml' },
    { name: 'Water', unit: 'ml' },
    { name: 'Yeast', unit: 'g' },
    { name: 'Baking Powder', unit: 'g' },
    { name: 'Baking Soda', unit: 'g' },
    { name: 'Vanilla Extract', unit: 'ml' },
    { name: 'Chocolate Chips', unit: 'g' },
    { name: 'Cocoa Powder', unit: 'g' },
    { name: 'Cinnamon', unit: 'g' },
    { name: 'Nutmeg', unit: 'g' },
    { name: 'Olive Oil', unit: 'ml' },
    { name: 'Garlic', unit: 'pcs' },
    { name: 'Onion', unit: 'pcs' },
    { name: 'Tomato', unit: 'pcs' },
    { name: 'Lemon', unit: 'pcs' },
];
