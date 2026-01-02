import { type LucideIcon } from 'lucide-react';
import { FieldValue } from 'firebase/firestore';

export type RecipeIngredientItem = {
  id: string;
  name: string;
  quantity: string;
  unit: string;
};

export type Product = {
  id: string;
  name: string;
  source: string;
  imageUrl: string;
  imageHint: string;
  featured: boolean;
  category?: string;
  description?: string | null;
  ingredients?: RecipeIngredientItem[];
  instructions?: string[];
  yieldPerPortion?: number | null;
  yieldUnit?: string | null;
  cookingTime?: number | null;
  ovenTemperature?: number | null;
  cost?: number;
  createdAt?: FieldValue | Date;
  updatedAt?: FieldValue | Date;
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
