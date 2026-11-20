import { Pressable, StyleSheet, Text } from 'react-native';
import { useFavorites } from '../hooks/useFavorites';
import type { Recipe } from '../types/recipe';

type Props = {
  recipe: Recipe;
};

export default function FavoriteButton({ recipe }: Props) {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  const favorite = isFavorite(recipe.id);

  function handlePress() {
    if (favorite) {
      removeFavorite(recipe.id);
    } else {
      addFavorite(recipe);
    }
  }

  return (
    <Pressable onPress={handlePress} style={styles.button}>
      <Text style={styles.icon}>
        {favorite ? '❤️' : '🤍'}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 24,
  },
});
