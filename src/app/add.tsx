import { useRouter } from 'expo-router';
import { Alert, StyleSheet, View } from 'react-native';

import { RecipeForm } from '../components/recipe-form';
import { useLocalRecipes } from '../context/LocalRecipesContext';

export default function AddRecipeScreen() {
  const router = useRouter();
  const { addRecipe } = useLocalRecipes();

  async function handleAddRecipe(
    name: string,
    cuisine: string,
    difficulty: string,
    imageUri: string | null
  ) {
    try {
      await addRecipe(name, cuisine, difficulty, imageUri);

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