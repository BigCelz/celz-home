import { Stack } from "expo-router";
import "../../global.css";
import { FavouritesProvider } from "@/context/favourites";

export default function RootLayout() {
  return (
    <FavouritesProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </FavouritesProvider>
  );
}