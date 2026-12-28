import { router } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const features = [
  { icon: "search-outline", label: "Browse homes that suit you" },
  { icon: "heart-outline", label: "Save your favourites" },
  { icon: "chatbubble-outline", label: "Contact property posters" },
] as const;

export default function App() {
  return (
    <SafeAreaView className="flex-1 bg-white px-5">
      <View className="flex-1 items-center justify-center">
        <View className="h-28 w-28 items-center justify-center rounded-full bg-gray-100">
          <Ionicons name="home" size={52} color="#4ade80" />
        </View>

        <Text className="mt-6 text-3xl font-bold text-black">
          Welcome to CelzHomes
        </Text>
        <Text className="mt-2 text-center text-base text-gray-500">
          Find a place that feels like home.
        </Text>

        <View className="mt-8 w-full gap-3">
          {features.map((feature) => (
            <View
              key={feature.icon}
              className="flex-row items-center gap-3 rounded-lg bg-gray-100 px-4 py-4"
            >
              <Ionicons name={feature.icon} size={20} color="#4ade80" />
              <Text className="text-sm text-gray-500">{feature.label}</Text>
            </View>
          ))}
        </View>
      </View>

      <TouchableOpacity
        onPress={() => router.replace("/home")}
        className="mb-4 items-center rounded-lg bg-green-400 py-4"
      >
        <Text className="text-base font-semibold text-white">Get started</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
