import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function MessageScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 items-center justify-center">
        <Text className="text-2xl font-bold text-gray-900 mb-2">Messages</Text>
        <Text className="text-gray-600">Your messages will appear here</Text>
      </View>
    </SafeAreaView>
  );
}
