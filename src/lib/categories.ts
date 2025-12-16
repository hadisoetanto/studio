import { type Category } from './types';

// This data is now used to seed the database for new users, but is not the primary source of truth.
export const INITIAL_CATEGORIES: Omit<Category, 'id'>[] = [
    { name: 'Dessert', icon: 'Cake' },
    { name: 'Main Course', icon: 'Utensils' },
];
