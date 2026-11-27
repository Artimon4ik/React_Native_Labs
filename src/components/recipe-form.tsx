import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

type RecipeFormProps = {
  onAddRecipe: (
    name: string,
    cuisine: string,
    difficulty: string,
    imageUri: string | null
  ) => Promise<boolean>;
};

export function RecipeForm({ onAddRecipe }: RecipeFormProps) {
  const [name, setName] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function pickImage() {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 0.9,
      });

      if (!result.canceled && result.assets[0]?.uri) {
        setImageUri(result.assets[0].uri);
      }
    } catch {
      Alert.alert('Ошибка', 'Не удалось выбрать фотографию');
    }
  }

  async function takePhoto() {
    try {
      let permission = await ImagePicker.getCameraPermissionsAsync();

      if (!permission.granted && permission.canAskAgain) {
        permission = await ImagePicker.requestCameraPermissionsAsync();
      }

      if (!permission.granted) {
        Alert.alert(
          'Нет доступа к камере',
          'Разрешите доступ к камере в настройках телефона'
        );
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 0.9,
      });

      if (!result.canceled && result.assets[0]?.uri) {
        setImageUri(result.assets[0].uri);
      }
    } catch {
      Alert.alert('Ошибка', 'Не удалось сделать фотографию');
    }
  }

  async function handleSubmit() {
    if (saving) return;

    if (
      !name.trim() ||
      !cuisine.trim() ||
      !difficulty.trim()
    ) {
      Alert.alert(
        'Ошибка',
        'Пожалуйста, заполните все поля'
      );
      return;
    }

    setSaving(true);

    try {
      const success = await onAddRecipe(
        name.trim(),
        cuisine.trim(),
        difficulty.trim(),
        imageUri
      );

      if (success) {
        setName('');
        setCuisine('');
        setDifficulty('');
        setImageUri(null);
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>
        Добавить свой рецепт
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Название рецепта"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Кухня (например, Italian)"
        value={cuisine}
        onChangeText={setCuisine}
      />

      <TextInput
        style={styles.input}
        placeholder="Сложность (например, Easy)"
        value={difficulty}
        onChangeText={setDifficulty}
      />

      <Pressable
        style={styles.imageButton}
        onPress={pickImage}
        disabled={saving}
      >
        <Text style={styles.buttonText}>
          Выбрать фотографию
        </Text>
      </Pressable>

      <Pressable
        style={styles.imageButton}
        onPress={takePhoto}
        disabled={saving}
      >
        <Text style={styles.buttonText}>
          Сделать фотографию
        </Text>
      </Pressable>

      {imageUri && (
        <View>
          <Image
            source={{ uri: imageUri }}
            style={styles.preview}
          />

          <Text
            style={styles.removeImage}
            onPress={() => {
              if (!saving) setImageUri(null);
            }}
          >
            Убрать фотографию
          </Text>
        </View>
      )}

      <Pressable
        style={styles.button}
        onPress={handleSubmit}
        disabled={saving}
      >
        <Text style={styles.buttonText}>
          {saving ? 'Сохранение...' : 'Добавить рецепт'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  input: {
    borderWidth: 1,
    borderColor: '#dddddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
  },

  imageButton: {
    backgroundColor: '#666666',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },

  preview: {
    width: '100%',
    height: 180,
    borderRadius: 8,
    marginBottom: 8,
  },

  removeImage: {
    color: 'red',
    textAlign: 'center',
    marginBottom: 12,
    fontSize: 16,
  },

  button: {
    backgroundColor: '#333333',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },

  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});