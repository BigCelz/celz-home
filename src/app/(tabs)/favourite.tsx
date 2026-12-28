import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import PropertyCard from "../../components/PropertyCard";
import { useFavourites } from "../../context/favourites";
import { properties } from "./data";

export default function Favourite() {
  const { favourites } = useFavourites();
  const saved = properties.filter((p) => favourites.includes(p.id));

  return (
    <SafeAreaView className="flex-1">
      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <Text className="my-4 text-2xl font-bold text-black">Favourites</Text>

        {saved.length === 0 && (
          <View className="items-center rounded-lg bg-white px-6 py-10 shadow-sm">
            <View className="h-16 w-16 items-center justify-center rounded-full bg-gray-100">
              <Ionicons name="heart-outline" size={30} color="#4ade80" />
            </View>
            <Text className="mt-4 text-lg font-semibold text-black">No favourites yet</Text>
            <Text className="mt-1 text-center text-gray-500">
              Tap the heart on a property to save it here.
            </Text>
            <TouchableOpacity
              onPress={() => router.navigate("/home")}
              className="mt-5 rounded-lg bg-green-400 px-4 py-2"
            >
              <Text className="text-white">Browse properties</Text>
            </TouchableOpacity>
          </View>
        )}

        {saved.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
