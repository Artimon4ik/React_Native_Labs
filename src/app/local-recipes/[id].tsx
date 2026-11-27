import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { useLocalRecipes } from '../../context/LocalRecipesContext';

export default function LocalRecipeDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { localRecipes, error } = useLocalRecipes();
  const [imageError, setImageError] = useState(false);

  const recipe = localRecipes.find(
    (item) => item.id === Number(id)
  );

  if (!recipe) {
    return (
      <View style={styles.container}>
        <Text>{error || 'Рецепт не найден'}</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {recipe.imageUri && !imageError ? (
        <Image
          source={{ uri: recipe.imageUri }}
          style={styles.image}
          onError={() => setImageError(true)}
        />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>
            Нет фотографии
          </Text>
        </View>
      )}

      <Text style={styles.title}>{recipe.name}</Text>

      <Text style={styles.info}>
        Кухня: {recipe.cuisine}
      </Text>

      <Text style={styles.info}>
        Сложность: {recipe.difficulty}
      </Text>

      <Text style={styles.source}>
        Рецепт создан пользователем
      </Text>

      <Pressable
        style={styles.button}
        onPress={() =>
          router.push({
            pathname: '/local-recipes/edit',
            params: { id: String(recipe.id) },
          })
        }
      >
        <Text style={styles.buttonText}>
          Редактировать рецепт
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    flexGrow: 1,
  },

  image: {
    width: '100%',
    height: 280,
    borderRadius: 12,
    marginBottom: 20,
  },

  placeholder: {
    height: 280,
    backgroundColor: '#eee',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  placeholderText: {
    color: '#888',
    fontSize: 16,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 16,
  },

  info: {
    fontSize: 18,
    marginBottom: 12,
  },

  source: {
    color: '#888',
    fontSize: 14,
    marginTop: 20,
  },

  button: {
    backgroundColor: '#333',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});