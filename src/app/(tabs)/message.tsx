import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Message() {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState("");

  const sendMessage = () => {
    setVisible(false);
    setMessage("");
    Alert.alert("Demo only", "Messaging isn't connected yet, so nothing was sent.");
  };

  return (
    <SafeAreaView className="flex-1 px-5">
      <Text className="my-4 text-2xl font-bold text-black">Messages</Text>

      <View className="items-center rounded-lg bg-white px-6 py-10 shadow-sm">
        <View className="h-16 w-16 items-center justify-center rounded-full bg-gray-100">
          <Ionicons name="chatbubble-outline" size={30} color="#4ade80" />
        </View>
        <Text className="mt-4 text-lg font-semibold text-black">No messages yet</Text>
        <Text className="mt-1 text-center text-gray-500">
          Have a question about a property? Reach out to the poster.
        </Text>
        <TouchableOpacity
          onPress={() => setVisible(true)}
          className="mt-5 rounded-lg bg-green-400 px-4 py-2"
        >
          <Text className="text-white">Contact poster</Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={() => setVisible(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          className="flex-1 justify-end bg-black/40"
        >
          <View className="rounded-t-3xl bg-white px-5 pb-10 pt-5">
            <View className="mb-4 flex-row items-center justify-between">
              <Text className="text-lg font-bold text-black">Contact poster</Text>
              <TouchableOpacity
                onPress={() => setVisible(false)}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel="Close"
              >
                <Ionicons name="close" size={24} color="#374151" />
              </TouchableOpacity>
            </View>

            <TextInput
              value={message}
              onChangeText={setMessage}
              placeholder="Hi, is this property still available?"
              placeholderTextColor="#6b7280"
              multiline
              textAlignVertical="top"
              className="h-32 rounded-lg bg-gray-200 px-4 py-3 text-black"
            />

            <TouchableOpacity
              onPress={sendMessage}
              disabled={!message.trim()}
              className={`mt-4 items-center rounded-lg py-3 ${message.trim() ? "bg-green-400" : "bg-gray-300"}`}
            >
              <Text className="font-semibold text-white">Send message</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}
