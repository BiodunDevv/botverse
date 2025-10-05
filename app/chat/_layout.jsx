import { Stack } from "expo-router";

export default function ChatLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="bioAI-bot" />
      <Stack.Screen name="create-bot" />
      <Stack.Screen name="voice-picker" />
    </Stack>
  );
}
