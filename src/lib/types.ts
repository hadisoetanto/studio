import { type LucideIcon } from 'lucide-react';

export type RecipeIngredient = {
  id: string;
  name: string;
  quantity: number;
  unit: 'g' | 'kg' | 'ml' | 'L' | 'oz' | 'pcs';
};

export type Product = {
  id: string;
  name: string;
  source: string;
  price: number;
  imageUrl: string;
  imageHint: string;
  featured: boolean;
  category?: string;
  description?: string;
  ingredients?: string | RecipeIngredient[];
  instructions?: string;
};

export type Category = {
    id: string;
    name: string;
    icon: string; // Icon name as string
};

export type DisplayCategory = {
    id: string;
    name: string;
    icon: LucideIcon;
};

export type Ingredient = {
    id: string;
    name: string;
    weight?: number;
    unit?: 'g' | 'kg' | 'ml' | 'L' | 'oz' | 'pcs';
    price?: number;
    currency?: 'Rp' | '$';
    stock?: number;
};

export type DisplayIngredient = {
    id: string;
    name: string;
    weight?: number;
    unit?: 'g' | 'kg' | 'ml' | 'L' | 'oz' | 'pcs';
    price?: number;
    currency?: 'Rp' | '$';
    stock?: number;
};
