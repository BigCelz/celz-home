import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { useFavourites } from "../context/favourites";
import { Property } from "@/app/(tabs)/data";

export default function PropertyCard({ property }: { property: Property }) {
  const { favourites, toggleFavourite } = useFavourites();
  const isFavourite = favourites.includes(property.id);

  const details = [
    { icon: "bed-outline", label: `${property.beds} Beds` },
    { icon: "water-outline", label: `${property.baths} Baths` },
    { icon: "resize-outline", label: `${property.sqft} sqft` },
  ] as const;

  return (
    <TouchableOpacity
      className="mb-5 overflow-hidden rounded-lg bg-white shadow-md"
      onPress={() =>
        router.push({ pathname: "/property/[id]", params: { id: property.id } })
      }
    >
      <Image source={{ uri: property.image }} className="h-56 w-full rounded-lg" resizeMode="cover" />

      <View className="absolute left-4 top-4 rounded-lg bg-white px-3 py-2">
        <Text className="text-base font-semibold text-black">{property.category}</Text>
      </View>

      <TouchableOpacity
        onPress={() => toggleFavourite(property.id)}
        activeOpacity={0.7}
        hitSlop={8}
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

      <View className="mt-3 flex-row items-center justify-between px-3 pb-3">
        <View className="flex-row items-center gap-3">
          {details.map((item) => (
            <View key={item.icon} className="flex-row items-center gap-1">
              <Ionicons name={item.icon} size={16} color="#4ade80" />
              <Text className="text-sm text-gray-500">{item.label}</Text>
            </View>
          ))}
        </View>
        <Text className="text-base font-bold text-black">
          ₦{property.price.toLocaleString()}
        </Text>
      </View>

      <Text numberOfLines={1} className="mb-3 px-3 text-lg font-bold">
        {property.title}
      </Text>

      <View className="flex-row items-center justify-between px-3 pb-4">
        <View className="mr-3 flex-1 flex-row items-center gap-1">
          <Ionicons name="location-outline" size={16} color="#4ade80" />
          <Text numberOfLines={1} className="flex-1 text-sm text-gray-500">
            {property.location}
          </Text>
        </View>
        <View className="flex-row items-center gap-1">
          <Ionicons name="star" size={16} color="#facc15" />
          <Text className="text-sm font-bold text-black">{property.rating}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}