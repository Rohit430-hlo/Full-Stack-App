import { Stack } from 'expo-router';
import {FavoritesProvider} from '../context/favoritesContext'

export default function RootLayout() {
  return (
     <FavoritesProvider>
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(tabs)" />
    </Stack>
    </FavoritesProvider>
  );
}
