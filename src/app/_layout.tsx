import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { FavoritesProvider } from '../context/FavoritesContext';
import { initDatabase } from '../database/initDatabase';

export default function RootLayout() {
  return (
    <SQLiteProvider
      databaseName="recipes.db"
      onInit={initDatabase}
    >
      <FavoritesProvider>
        <Stack>
          <Stack.Screen
            name="(tabs)"
            options={{ headerShown: false }}
          />

          <Stack.Screen
            name="recipes/[id]"
            options={{ title: 'Подробности рецепта' }}
          />

          <Stack.Screen
            name="add"
            options={{
              title: 'Добавить рецепт',
              presentation: 'modal',
            }}
          />
        </Stack>
      </FavoritesProvider>
    </SQLiteProvider>
  );
}