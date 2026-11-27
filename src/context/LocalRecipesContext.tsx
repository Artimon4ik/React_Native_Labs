import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from 'react';

import { Directory, File, Paths } from 'expo-file-system';
import { useSQLiteContext } from 'expo-sqlite';
import type { LocalRecipe } from '../types/recipe';

type LocalRecipesContextType = {
  localRecipes: LocalRecipe[];
  addRecipe: (
    name: string,
    cuisine: string,
    difficulty: string,
    imageUri: string | null
  ) => Promise<void>;
  updateRecipe: (
    id: number,
    name: string,
    cuisine: string,
    difficulty: string
  ) => Promise<void>;
  deleteRecipe: (id: number) => Promise<void>;
  error: string | null;
};

const LocalRecipesContext = createContext<
  LocalRecipesContextType | undefined
>(undefined);

export function LocalRecipesProvider({
  children,
}: {
  children: ReactNode;
}) {
  const db = useSQLiteContext();

  const [localRecipes, setLocalRecipes] = useState<LocalRecipe[]>([]);
  const [error, setError] = useState<string | null>(null);

  const loadRecipes = useCallback(async () => {
    try {
      const recipes = await db.getAllAsync<LocalRecipe>(
        `SELECT id, name, cuisine, difficulty,
         image_uri AS imageUri
         FROM local_recipes
         ORDER BY id DESC`
      );

      setLocalRecipes(recipes);
      setError(null);
    } catch {
      setError('Не удалось загрузить рецепты');
    }
  }, [db]);

  useEffect(() => {
    loadRecipes();
  }, [loadRecipes]);

  async function addRecipe(
    name: string,
    cuisine: string,
    difficulty: string,
    imageUri: string | null
  ) {
    let savedFile: File | null = null;

    try {
      if (imageUri) {
        const directory = new Directory(Paths.document, 'recipes');

        directory.create({
          idempotent: true,
          intermediates: true,
        });

        const source = new File(imageUri);

        if (!source.exists) {
          throw new Error('Фотография не найдена');
        }

        const fileName =
          `${Date.now()}-${Math.random().toString(36).slice(2)}` +
          `${source.extension || '.jpg'}`;

        savedFile = new File(directory, fileName);

        source.copy(savedFile);
      }

      await db.runAsync(
        `INSERT INTO local_recipes
         (name, cuisine, difficulty, image_uri)
         VALUES (?, ?, ?, ?)`,
        name,
        cuisine,
        difficulty,
        savedFile?.uri ?? null
      );
    } catch (error) {
      try {
        if (savedFile?.exists) {
          savedFile.delete();
        }
      } catch {
        console.warn('Не удалось удалить временную копию');
      }

      throw error;
    }

    await loadRecipes();
  }

  async function updateRecipe(
    id: number,
    name: string,
    cuisine: string,
    difficulty: string
  ) {
    try {
      const result = await db.runAsync(
        `UPDATE local_recipes
         SET name = ?, cuisine = ?, difficulty = ?
         WHERE id = ?`,
        name,
        cuisine,
        difficulty,
        id
      );

      if (result.changes === 0) {
        throw new Error('Рецепт не найден');
      }
    } catch (error) {
      setError('Не удалось обновить рецепт');
      throw error;
    }

    await loadRecipes();
  }

  async function deleteRecipe(id: number) {
    const recipe = await db.getFirstAsync<LocalRecipe>(
      `SELECT id, name, cuisine, difficulty,
       image_uri AS imageUri
       FROM local_recipes
       WHERE id = ?`,
      id
    );

    if (!recipe) {
      return;
    }

    await db.runAsync(
      'DELETE FROM local_recipes WHERE id = ?',
      id
    );

    let cleanupError = false;

    if (recipe.imageUri) {
      try {
        const directory = new Directory(Paths.document, 'recipes');
        const file = new File(recipe.imageUri);

        if (
          file.parentDirectory.uri === directory.uri &&
          file.exists
        ) {
          file.delete();

          console.log('Фотография удалена:', recipe.imageUri);
          console.log('Файл существует:', file.exists);
        }
      } catch {
        cleanupError = true;
      }
    }

    await loadRecipes();

    if (cleanupError) {
      setError('Рецепт удалён, но не удалось удалить фотографию');
    }
  }

  return (
    <LocalRecipesContext.Provider
      value={{
        localRecipes,
        addRecipe,
        updateRecipe,
        deleteRecipe,
        error,
      }}
    >
      {children}
    </LocalRecipesContext.Provider>
  );
}

export function useLocalRecipes() {
  const context = useContext(LocalRecipesContext);

  if (!context) {
    throw new Error(
      'useLocalRecipes must be used inside LocalRecipesProvider'
    );
  }

  return context;
}