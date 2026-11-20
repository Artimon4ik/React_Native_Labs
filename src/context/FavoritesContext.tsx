
import { createContext, useReducer, type ReactNode } from 'react';
import type { Recipe } from '../types/recipe';

type FavoritesAction =
  | { type: 'add'; recipe: Recipe }
  | { type: 'remove'; recipeId: number }
  | { type: 'clear' };

type FavoritesContextValue = {
  favorites: Recipe[];
  addFavorite: (recipe: Recipe) => void;
  removeFavorite: (id: number) => void;
  clearFavorites: () => void;
  isFavorite: (id: number) => boolean;
};

export const FavoritesContext =
  createContext<FavoritesContextValue | null>(null);

function favoritesReducer(
  state: Recipe[],
  action: FavoritesAction
): Recipe[] {
  switch (action.type) {
    case 'add':
      if (state.some(recipe => recipe.id === action.recipe.id)) {
        return state;
      }
      return [...state, action.recipe];

    case 'remove':
      return state.filter(recipe => recipe.id !== action.recipeId);

    case 'clear':
      return [];

    default:
      return state;
  }
}

export function FavoritesProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [favorites, dispatch] = useReducer(favoritesReducer, []);

  function addFavorite(recipe: Recipe) {
    dispatch({ type: 'add', recipe });
  }

  function removeFavorite(id: number) {
    dispatch({ type: 'remove', recipeId: id });
  }

  function clearFavorites() {
    dispatch({ type: 'clear' });
  }

  function isFavorite(id: number) {
    return favorites.some(recipe => recipe.id === id);
  }

  return (
    <FavoritesContext
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        clearFavorites,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext>
  );
}
