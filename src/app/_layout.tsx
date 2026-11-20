import { Stack } from 'expo-router';
import { FavoritesProvider } from '../context/FavoritesContext';

export default function RootLayout() {
  return (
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
  );
}
