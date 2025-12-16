import { type LucideIcon } from 'lucide-react';

export type Product = {
  id: string;
  name: string;
  source: string;
  price: number;
  imageUrl: string;
  imageHint: string;
  featured: boolean;
  category?: string;
};

export type Category = {
    name: string;
    icon: string; // Icon name as string
};

export type DisplayCategory = {
    name: string;
    icon: LucideIcon;
};
