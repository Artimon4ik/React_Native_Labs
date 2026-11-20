
import { useRouter } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Recipe } from '../types/recipe';
import FavoriteButton from './favorite-button';

type RecipeCardProps = {
  recipe: Recipe;
};

export function RecipeCard({ recipe }: RecipeCardProps) {
  const router = useRouter();

  return (
    <View style={styles.card}>
      <Pressable
        onPress={() =>
          router.push({
            pathname: '/recipes/[id]',
            params: { id: String(recipe.id) },
          })
        }
      >
        <Image source={{ uri: recipe.image }} style={styles.image} />

        <View style={styles.info}>
          <Text style={styles.name}>{recipe.name}</Text>
          <Text>Кухня: {recipe.cuisine}</Text>
          <Text>Сложность: {recipe.difficulty}</Text>
          <Text>Рейтинг: {recipe.rating}</Text>
        </View>
      </Pressable>

      <View style={styles.favorite}>
        <FavoriteButton recipe={recipe} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
  },

  image: {
    width: '100%',
    height: 200,
  },

  info: {
    padding: 12,
    gap: 5,
  },

  name: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  favorite: {
    alignItems: 'flex-end',
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
});
