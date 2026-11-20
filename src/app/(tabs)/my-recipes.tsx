
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { RecipeCard } from '../../components/recipe-card';
import { useFavorites } from '../../hooks/useFavorites';

export default function MyRecipesScreen() {
  const { favorites, clearFavorites } = useFavorites();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Избранные рецепты</Text>

      <FlatList
        data={favorites}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <RecipeCard recipe={item} />}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Пока нет избранных рецептов
          </Text>
        }
      />

      {favorites.length > 0 && (
        <Text style={styles.clear} onPress={clearFavorites}>
          Очистить избранное
        </Text>
      )}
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
  },

  empty: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 40,
  },

  clear: {
    fontSize: 16,
    color: 'red',
    textAlign: 'center',
    padding: 16,
  },
});
