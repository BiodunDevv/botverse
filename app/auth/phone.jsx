import { Ionicons } from "@expo/vector-icons";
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

export default function PhoneAuthScreen() {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [error, setError] = useState("");

  const handleSendCode = () => {
    // Clear previous error
    setError("");

    // Validate phone number
    if (!phoneNumber || phoneNumber.length < 10) {
      setError("Please enter a valid phone number");
      return;
    }

    // TODO: Implement phone verification logic
    console.log("Sending verification code to:", phoneNumber);
    // Navigate to verification screen
    router.push("/auth/verify-phone");
  };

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
              Phone number
            </Text>

            {/* Phone Input Container */}
            <View className="bg-white rounded-2xl px-6 py-4 mb-4 flex-row items-center">
              {/* Country Code Section */}
              <TouchableOpacity className="flex-row items-center mr-4">
                <Text className="text-[24px] mr-2">🇳🇬</Text>
                <Text className="text-[18px] font-semibold text-gray-900 mr-1">
                  +234
                </Text>
              </TouchableOpacity>

              {/* Divider */}
              <View className="w-[1px] h-8 bg-gray-200 mr-4" />

              {/* Phone Number Input */}
              <TextInput
                className="flex-1 text-[18px] text-gray-900 font-medium"
                placeholder="812-345-6789"
                placeholderTextColor="#999"
                keyboardType="phone-pad"
                value={phoneNumber}
                onChangeText={(text) => {
                  setPhoneNumber(text);
                  if (error) setError(""); // Clear error on typing
                }}
                maxLength={15}
              />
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
          </View>

          {/* Footer - Alternative Option - Fixed at bottom */}
          <View className="flex-row justify-center items-center px-8 pb-8">
            <Text className="text-gray-600 text-[15px]">
              Want to use email?{" "}
            </Text>
            <TouchableOpacity onPress={() => router.push("/auth/email")}>
              <Text className="text-[#5B5FEF] text-[15px] font-semibold">
                Sign in with Email
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}
