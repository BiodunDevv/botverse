import { useRouter } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

export default function CurrentUserScreen() {
  const router = useRouter();

  // Redirect authenticated users to tabs
  React.useEffect(() => {
    router.replace("/(tabs)");
  }, []);

  return (
    <View className="flex-1 bg-white items-center justify-center px-6">
      <Text className="text-gray-600 text-center">Redirecting...</Text>
    </View>
  );
}
