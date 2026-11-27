import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { RecipeCard } from '../../components/recipe-card';
import { useLocalRecipes } from '../../context/LocalRecipesContext';
import { useFavorites } from '../../hooks/useFavorites';

export default function MyRecipesScreen() {
  const router = useRouter();
  const { favorites, clearFavorites } = useFavorites();
  const { localRecipes, deleteRecipe, error } = useLocalRecipes();

  const [failedImages, setFailedImages] = useState<string[]>([]);

  async function handleDeleteRecipe(id: number) {
    try {
      await deleteRecipe(id);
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

            {error && (
              <Text style={styles.error}>{error}</Text>
            )}

            {!error && localRecipes.length === 0 && (
              <Text style={styles.empty}>
                Пока нет созданных рецептов
              </Text>
            )}

            {localRecipes.map((recipe) => (
              <View key={recipe.id} style={styles.localCard}>
                <Pressable
                  onPress={() =>
                    router.push({
                      pathname: '/local-recipes/[id]',
                      params: { id: String(recipe.id) },
                    })
                  }
                >
                  {recipe.imageUri &&
                  !failedImages.includes(recipe.imageUri) ? (
                    <Image
                      source={{ uri: recipe.imageUri }}
                      style={styles.recipeImage}
                      onError={() => {
                        setFailedImages((previous) => [
                          ...previous,
                          recipe.imageUri!,
                        ]);
                      }}
                    />
                  ) : (
                    <View style={styles.placeholder}>
                      <Text style={styles.placeholderText}>
                        Нет фотографии
                      </Text>
                    </View>
                  )}

                  <Text style={styles.recipeName}>
                    {recipe.name}
                  </Text>

                  <Text>Кухня: {recipe.cuisine}</Text>
                  <Text>Сложность: {recipe.difficulty}</Text>
                </Pressable>

                <Text
                  style={styles.deleteButton}
                  onPress={() => handleDeleteRecipe(recipe.id)}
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

  recipeImage: {
    width: '100%',
    height: 180,
    borderRadius: 8,
    marginBottom: 12,
  },

  placeholder: {
    height: 180,
    backgroundColor: '#eeeeee',
    borderRadius: 8,
    marginBottom: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  placeholderText: {
    color: '#888',
    fontSize: 16,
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

  error: {
    color: 'red',
    textAlign: 'center',
    marginVertical: 12,
  },
});