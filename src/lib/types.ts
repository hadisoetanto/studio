export type Product = {
  id: string;
  name: string;
  brand: string;
  price: number;
  imageUrl: string;
  imageHint: string;
  featured: boolean;
  category?: string;
};
