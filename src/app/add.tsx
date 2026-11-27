import { useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { Alert, StyleSheet, View } from 'react-native';

import { RecipeForm } from '../components/recipe-form';

export default function AddRecipeScreen() {
  const router = useRouter();
  const db = useSQLiteContext();

  async function handleAddRecipe(
  name: string,
  cuisine: string,
  difficulty: string
) {
  try {
    await db.runAsync(
      'INSERT INTO local_recipes (name, cuisine, difficulty) VALUES (?, ?, ?)',
      name,
      cuisine,
      difficulty
    );

    router.back();
    return true;
  } catch {
    Alert.alert('Ошибка', 'Не удалось сохранить рецепт');
    return false;
    }
  }

  return (
    <View style={styles.container}>
      <RecipeForm onAddRecipe={handleAddRecipe} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
});