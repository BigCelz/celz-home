import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { Alert, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFavourites } from "@/context/favourites";

export default function Profile() {
  const { favourites } = useFavourites();

  const comingSoon = () => Alert.alert("Coming soon", "This isn't available yet.");

  const menu = [
    {
      icon: "heart-outline",
      label: `Favourites (${favourites.length})`,
      onPress: () => router.navigate("/favourite"),
    },
    {
      icon: "chatbubble-outline",
      label: "Messages",
      onPress: () => router.navigate("/message"),
    },
    { icon: "settings-outline", label: "Settings", onPress: comingSoon },
    { icon: "help-circle-outline", label: "Help & support", onPress: comingSoon },
  ] as const;

  return (
    <SafeAreaView className="flex-1">
      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <Text className="my-4 text-2xl font-bold text-black">Profile</Text>

        <View className="items-center rounded-lg bg-white px-6 py-8 shadow-sm">
          <Image
            source={{
              uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHyH2ycErg5nEFLVIE8gvgyc5LBoKkm32IDeUmhQMFHA&s=10",
            }}
            className="h-24 w-24 rounded-full"
          />
          <Text className="mt-4 text-lg font-semibold text-black">Celz</Text>
          <Text className="mt-1 text-gray-500">Welcome back to CelzHomes</Text>
        </View>

        <View className="mt-4 gap-3">
          {menu.map((item) => (
            <TouchableOpacity
              key={item.icon}
              onPress={item.onPress}
              className="flex-row items-center gap-3 rounded-lg bg-white px-4 py-4 shadow-sm"
            >
              <Ionicons name={item.icon} size={20} color="#4ade80" />
              <Text className="flex-1 text-black">{item.label}</Text>
              <Ionicons name="chevron-forward" size={18} color="#9ca3af" />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          onPress={() => router.replace("/")}
          className="mt-6 items-center rounded-lg bg-gray-100 py-3"
        >
          <Text className="font-semibold text-red-500">Log out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
