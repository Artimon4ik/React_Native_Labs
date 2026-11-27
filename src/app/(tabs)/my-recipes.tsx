import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { RecipeCard } from '../../components/recipe-card';
import { useFavorites } from '../../hooks/useFavorites';

type LocalRecipe = {
  id: number;
  name: string;
  cuisine: string;
  difficulty: string;
};

export default function MyRecipesScreen() {
  const { favorites, clearFavorites } = useFavorites();
  const db = useSQLiteContext();

  const [localRecipes, setLocalRecipes] = useState<LocalRecipe[]>([]);

  const loadRecipes = useCallback(async () => {
    try {
      const recipes = await db.getAllAsync<LocalRecipe>(
        'SELECT * FROM local_recipes ORDER BY id DESC'
      );

      setLocalRecipes(recipes);
    } catch {
      Alert.alert('Ошибка', 'Не удалось загрузить рецепты');
    }
  }, [db]);

  useFocusEffect(
    useCallback(() => {
      loadRecipes();
    }, [loadRecipes])
  );

  async function deleteRecipe(id: number) {
    try {
      await db.runAsync(
        'DELETE FROM local_recipes WHERE id = ?',
        id
      );

      await loadRecipes();
    } catch {
      Alert.alert('Ошибка', 'Не удалось удалить рецепт');
    }
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={favorites}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <RecipeCard recipe={item} />}
        ListHeaderComponent={
          <Text style={styles.title}>Избранные рецепты</Text>
        }
        ListEmptyComponent={
          <Text style={styles.empty}>
            Пока нет избранных рецептов
          </Text>
        }
        ListFooterComponent={
          <View>
            {favorites.length > 0 && (
              <Text style={styles.clear} onPress={clearFavorites}>
                Очистить избранное
              </Text>
            )}

            <Text style={styles.title}>Мои созданные рецепты</Text>

            {localRecipes.length === 0 && (
              <Text style={styles.empty}>
                Пока нет созданных рецептов
              </Text>
            )}

            {localRecipes.map((recipe) => (
              <View key={recipe.id} style={styles.localCard}>
                <Text style={styles.recipeName}>{recipe.name}</Text>
                <Text>Кухня: {recipe.cuisine}</Text>
                <Text>Сложность: {recipe.difficulty}</Text>

                <Text
                  style={styles.deleteButton}
                  onPress={() => deleteRecipe(recipe.id)}
                >
                  Удалить рецепт
                </Text>
              </View>
            ))}
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    marginTop: 16,
  },

  empty: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginVertical: 20,
  },

  clear: {
    fontSize: 16,
    color: 'red',
    textAlign: 'center',
    padding: 16,
  },

  localCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },

  recipeName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  deleteButton: {
    color: 'red',
    fontSize: 16,
    marginTop: 12,
  },
});