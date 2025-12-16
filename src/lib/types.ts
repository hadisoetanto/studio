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
