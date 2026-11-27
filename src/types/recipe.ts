export type Recipe = {
  id: number;
  name: string;
  image: string;
  cuisine: string;
  difficulty: string;
  rating: number;
};

export type RecipesResponse = {
  recipes: Recipe[];
  total: number;
  skip: number;
  limit: number;
};

export type LocalRecipe = {
  id: number;
  name: string;
  cuisine: string;
  difficulty: string;
  imageUri: string | null;
};