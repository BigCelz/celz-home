import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useLocalSearchParams } from "expo-router";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFavourites } from "@/context/favourites";
import { properties } from "../(tabs)/data";

export default function PropertyDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { favourites, toggleFavourite } = useFavourites();
  const property = properties.find((p) => p.id === id);

  if (!property) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Text className="text-gray-500">Property not found</Text>
        <TouchableOpacity
          onPress={() => router.back()}
          className="mt-4 rounded-lg bg-green-400 px-4 py-2"
        >
          <Text className="text-white">Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const isFavourite = favourites.includes(property.id);

  const details = [
    { icon: "bed-outline", label: `${property.beds} Beds` },
    { icon: "water-outline", label: `${property.baths} Baths` },
    { icon: "resize-outline", label: `${property.sqft} sqft` },
  ] as const;

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false}>
        <View className="mt-2">
          <Image
            source={{ uri: property.image }}
            className="h-72 w-full rounded-lg"
            resizeMode="cover"
          />

          <TouchableOpacity
            onPress={() => router.back()}
            className="absolute left-3 top-3 h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-md"
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={20} color="#374151" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => toggleFavourite(property.id)}
            className="absolute right-3 top-3 h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-md"
            accessibilityRole="button"
            accessibilityLabel="Favourite"
            accessibilityState={{ selected: isFavourite }}
          >
            <Ionicons
              name={isFavourite ? "heart" : "heart-outline"}
              size={20}
              color={isFavourite ? "#ef4444" : "#374151"}
            />
          </TouchableOpacity>
        </View>

        <View className="mt-4 flex-row items-center justify-between">
          <Text className="text-2xl font-bold text-black">
            ₦{property.price.toLocaleString()}
            <Text className="text-sm font-normal text-gray-500"> / year</Text>
          </Text>
          <View className="flex-row items-center gap-1">
            <Ionicons name="star" size={16} color="#facc15" />
            <Text className="text-sm font-bold text-black">{property.rating}</Text>
          </View>
        </View>

        <Text className="mt-2 text-lg font-bold text-black">{property.title}</Text>

        <View className="mt-2 flex-row items-center gap-1">
          <Ionicons name="location-outline" size={16} color="#4ade80" />
          <Text className="flex-1 text-sm text-gray-500">{property.location}</Text>
        </View>

        <View className="mt-4 flex-row justify-between rounded-lg bg-gray-100 px-4 py-4">
          {details.map((item) => (
            <View key={item.icon} className="flex-row items-center gap-1">
              <Ionicons name={item.icon} size={18} color="#4ade80" />
              <Text className="text-sm text-gray-500">{item.label}</Text>
            </View>
          ))}
        </View>

        <Text className="mt-5 text-lg font-semibold text-black">Description</Text>
        <Text className="mt-2 leading-6 text-gray-500">{property.description}</Text>
      </ScrollView>

      <View className="px-5 pb-2 pt-3">
        <TouchableOpacity
          onPress={() => router.navigate("/message")}
          className="items-center rounded-lg bg-green-400 py-3"
        >
          <Text className="font-semibold text-white">Contact poster</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}