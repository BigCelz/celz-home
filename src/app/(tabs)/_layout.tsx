import { Feather } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { router, Tabs, usePathname } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";

const tabs = [
  { name: "home", icon: "home" },
  { name: "favourite", icon: "heart" },
  { name: "message", icon: "message-circle" },
  { name: "profile", icon: "user" },
] as const;

function CustomTabBar() {
  const pathname = usePathname();

  return (
    <View style={styles.wrapper}>
      <BlurView intensity={100} tint="light" style={styles.bar}>
        {tabs.map((tab) => {
          const focused = pathname === `/${tab.name}`;

          return (
            <Pressable
              key={tab.name}
              onPress={() => router.navigate(`/${tab.name}`)}
              style={styles.tab}
              accessibilityRole="button"
              accessibilityLabel={tab.name}
              accessibilityState={{ selected: focused }}
            >
              <View style={[styles.icon, focused && styles.iconActive]}>
                <Feather
                  name={tab.icon}
                  size={22}
                  color={focused ? "#fff" : "#999"}
                />
              </View>
            </Pressable>
          );
        })}
      </BlurView>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }} tabBar={() => <CustomTabBar />}>
      <Tabs.Screen name="home" />
      <Tabs.Screen name="favourite" />
      <Tabs.Screen name="message" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    bottom: 28,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  bar: {
    width: "90%",
    flexDirection: "row",
    paddingVertical: 10,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "rgba(255,255,255,0.7)",
  },
  tab: {
    flex: 1,
    alignItems: "center",
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  iconActive: {
    backgroundColor: "#4ade80",
  },
});
