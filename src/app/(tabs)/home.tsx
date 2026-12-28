import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import PropertyCard from "@/components/PropertyCard";
import { categories, properties } from "./data";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProperties =
    activeCategory === "All"
      ? properties
      : properties.filter((p) => p.category === activeCategory);

  return (
    <SafeAreaView className="flex-1">
      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* header */}
        <View className="flex-row items-center justify-between mt-4 mb-4">
          {/* left side */}
          <View>
            <Text className="text-2xl font-bold text-black">CelzHomes</Text>
          </View>

          {/* right side */}
          <View className="flex-row items-center gap-4">
            <TouchableOpacity>
              <Ionicons name="notifications" size={24} color="black" />
            </TouchableOpacity>

            <Image
              source={{
                uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHyH2ycErg5nEFLVIE8gvgyc5LBoKkm32IDeUmhQMFHA&s=10",
              }}
              className="h-12 w-12 rounded-full"
            />
          </View>
        </View>

        {/* search bar */}
        <View className="bg-gray-200 rounded-lg gap-3 flex-row items-center py-2 px-4 mt-4">
          <Ionicons name="search" size={20} color="gray" />
          <TextInput
            className="text-gray-500 flex-1 ml-2 text-md"
            placeholder="Search..."
          />
        </View>

        {/* categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="mt-4"
        >
          {categories.map((category, index) => (
            <TouchableOpacity
              key={index}
              className={`rounded-lg py-2 px-4 mr-2 ${activeCategory === category ? "bg-green-400" : "bg-gray-100"}`}
              onPress={() => setActiveCategory(category)}
            >
              <Text
                className={`text-md ${activeCategory === category ? "text-white" : "text-gray-500"}`}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* properties */}
        <View className="mt-4">
          {filteredProperties.length === 0 && (
            <View className="items-center rounded-lg bg-white px-6 py-10 shadow-sm">
              <View className="h-16 w-16 items-center justify-center rounded-full bg-gray-100">
                <Ionicons name="home-outline" size={30} color="#4ade80" />
              </View>

              <Text className="mt-4 text-lg font-semibold text-black">
                No {activeCategory} listings yet
              </Text>
              <Text className="mt-1 text-center text-gray-500">
                Check back soon or explore other properties.
              </Text>

              <TouchableOpacity
                onPress={() => setActiveCategory("All")}
                className="mt-5 rounded-lg bg-green-400 px-4 py-2"
              >
                <Text className="text-white">View all properties</Text>
              </TouchableOpacity>
            </View>
          )}

          {filteredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
