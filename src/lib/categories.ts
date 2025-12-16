import { List, Armchair, Lamp, Archive } from 'lucide-react';
import { type Category } from './types';

export const INITIAL_CATEGORIES: Category[] = [
    { name: 'All', icon: List },
    { name: 'Chair', icon: Armchair },
    { name: 'Lamp', icon: Lamp },
    { name: 'Uncategorized', icon: Archive },
];
