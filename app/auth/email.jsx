import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Keyboard,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function EmailAuthScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSendCode = () => {
    // Clear previous error
    setError("");

    // Simple email validation
    if (!email || !email.includes("@") || !email.includes(".")) {
      setError("Please enter a valid email address");
      return;
    }

    // TODO: Implement email verification logic
    console.log("Sending verification code to:", email);
    // Navigate to verification screen
    router.push("/auth/verify-email");
  };

  const isValidEmail = email.includes("@") && email.includes(".");

  return (
    <SafeAreaView className="flex-1 bg-[#F5F5F7]">
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View className="flex-1">
          {/* Header */}
          <View className="flex-row items-center justify-between px-6 py-4">
            <TouchableOpacity
              onPress={() => router.back()}
              className="w-10 h-10 items-center justify-center"
            >
              <Ionicons name="chevron-back" size={28} color="#000" />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.push("/chat/bioAI-bot")}
              className="w-10 h-10 items-center justify-center"
            >
              <Ionicons name="headset-outline" size={26} color="#000" />
            </TouchableOpacity>
          </View>

          {/* Content */}
          <View className="flex-1 px-8 pt-8">
            {/* Title */}
            <Text className="text-[32px] font-bold text-gray-900 mb-12">
              Email address
            </Text>

            {/* Email Input Container */}
            <View className="bg-white rounded-2xl px-6 py-5 mb-4 flex-row items-center">
              {/* Email Icon */}
              <MaterialIcons
                name="email"
                size={24}
                color="#5B5FEF"
                style={{ marginRight: 12 }}
              />

              {/* Divider */}
              <View className="w-[1px] h-8 bg-gray-200 mr-4" />

              {/* Email Input */}
              <TextInput
                className="flex-1 text-[18px] text-gray-900 font-medium"
                placeholder="yourname@example.com"
                placeholderTextColor="#999"
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (error) setError(""); // Clear error on typing
                }}
              />

              {/* Check Icon when valid */}
              {isValidEmail && (
                <Ionicons name="checkmark-circle" size={24} color="#34C759" />
              )}
            </View>

            {/* Error Message - Directly under input */}
            {error ? (
              <View className="flex-row items-center mb-6 -mt-4">
                <Ionicons name="alert-circle" size={16} color="#EF4444" />
                <Text className="text-red-500 text-[13px] ml-2 font-medium">
                  {error}
                </Text>
              </View>
            ) : null}

            {/* Send Verification Button */}
            <TouchableOpacity
              onPress={handleSendCode}
              className="bg-[#5B5FEF] rounded-full py-5 items-center mb-8"
              activeOpacity={0.85}
              style={{
                shadowColor: "#5B5FEF",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 8,
              }}
            >
              <Text className="text-white text-[17px] font-semibold">
                Send Verification Code
              </Text>
            </TouchableOpacity>

            {/* Info Text */}
            <View className="mb-6 px-4">
              <Text className="text-gray-500 text-[14px] text-center leading-5">
                We'll send you a verification code to confirm your email address
              </Text>
            </View>

            {/* Spacer to push footer to bottom */}
            <View className="flex-1" />

            {/* Footer */}
            <View className="flex-row justify-center items-center pb-6">
              <Text className="text-gray-600 text-[15px]">
                Want to use phone?{" "}
              </Text>
              <TouchableOpacity onPress={() => router.push("/auth/phone")}>
                <Text className="text-[#5B5FEF] text-[15px] font-semibold">
                  Sign in with Phone
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}
