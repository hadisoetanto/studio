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

export type Category = {
  id: string;
  name: string;
  icon?: string;
};


// Deprecated types from recipe app
export type Ingredient = {
  id: string;
  name: string;
  quantity: string;
};

export type Recipe = {
  id: string;
  name: string;
  category: string;
  prepTime: string;
  rating: number;
  servings: number;
  featured: boolean;
  imageUrl: string;
  imageHint: string;
  ingredients: Ingredient[];
  instructions: string[];
};
