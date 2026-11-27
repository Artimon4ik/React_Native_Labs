import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import { useLocalRecipes } from '../../context/LocalRecipesContext';

export default function EditRecipeScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { localRecipes, updateRecipe } = useLocalRecipes();

  const recipe = localRecipes.find(
    (item) => item.id === Number(id)
  );

  const [name, setName] = useState(recipe?.name ?? '');
  const [cuisine, setCuisine] = useState(recipe?.cuisine ?? '');
  const [difficulty, setDifficulty] = useState(
    recipe?.difficulty ?? ''
  );

  const [saving, setSaving] = useState(false);

  async function handleSave() {
    if (saving) {
      return;
    }

    if (!name.trim() || !cuisine.trim() || !difficulty.trim()) {
      Alert.alert('Ошибка', 'Заполните все поля');
      return;
    }

    setSaving(true);

    try {
      await updateRecipe(
        Number(id),
        name.trim(),
        cuisine.trim(),
        difficulty.trim()
      );

      router.back();
    } catch {
      Alert.alert('Ошибка', 'Не удалось обновить рецепт');
    } finally {
      setSaving(false);
    }
  }

  if (!recipe) {
    return (
      <View style={styles.container}>
        <Text>Рецепт не найден</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Редактирование рецепта</Text>

      <Text style={styles.label}>Название</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        editable={!saving}
      />

      <Text style={styles.label}>Кухня</Text>
      <TextInput
        style={styles.input}
        value={cuisine}
        onChangeText={setCuisine}
        editable={!saving}
      />

      <Text style={styles.label}>Сложность</Text>
      <TextInput
        style={styles.input}
        value={difficulty}
        onChangeText={setDifficulty}
        editable={!saving}
      />

      <Text style={styles.info}>
        Фотография рецепта останется без изменений
      </Text>

      <Pressable
        style={styles.button}
        onPress={handleSave}
        disabled={saving}
      >
        <Text style={styles.buttonText}>
          {saving ? 'Сохранение...' : 'Сохранить изменения'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#fff',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  label: {
    fontSize: 16,
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    fontSize: 16,
  },

  info: {
    color: '#888',
    fontSize: 14,
    marginBottom: 20,
  },

  button: {
    backgroundColor: '#333',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});