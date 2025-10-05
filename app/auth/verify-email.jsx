import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
  Keyboard,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function VerifyEmailScreen() {
  const router = useRouter();
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef([]);

  const handleCodeChange = (text, index) => {
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    // Auto-focus next input
    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-verify when all fields filled
    if (newCode.every((digit) => digit !== "") && index === 5) {
      handleVerify();
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const verificationCode = code.join("");
    console.log("Verifying code:", verificationCode);
    // TODO: Implement verification logic
    router.replace("/(tabs)");
  };

  const handleResend = () => {
    console.log("Resending code...");
    setCode(["", "", "", "", "", ""]);
    inputRefs.current[0]?.focus();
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
            {/* Icon */}
            <View className="items-center mb-6">
              <View className="w-20 h-20 bg-[#5B5FEF]/10 rounded-full items-center justify-center">
                <MaterialIcons name="email" size={40} color="#5B5FEF" />
              </View>
            </View>

            {/* Title */}
            <Text className="text-[32px] font-bold text-gray-900 mb-3 text-center">
              Check your email
            </Text>

            <Text className="text-[16px] text-gray-600 mb-12 text-center px-4">
              We sent a verification code to your email address
            </Text>

            {/* Code Input */}
            <View className="flex-row justify-between mb-8">
              {code.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={(ref) => (inputRefs.current[index] = ref)}
                  className="w-14 h-16 bg-white rounded-2xl text-center text-[24px] font-bold text-gray-900"
                  style={{
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.05,
                    shadowRadius: 4,
                    elevation: 2,
                  }}
                  maxLength={1}
                  keyboardType="number-pad"
                  value={digit}
                  onChangeText={(text) => handleCodeChange(text, index)}
                  onKeyPress={(e) => handleKeyPress(e, index)}
                />
              ))}
            </View>

            {/* Verify Button */}
            <TouchableOpacity
              onPress={handleVerify}
              disabled={code.some((digit) => digit === "")}
              className={`rounded-full py-5 items-center mb-6 ${
                code.every((digit) => digit !== "")
                  ? "bg-[#5B5FEF]"
                  : "bg-gray-300"
              }`}
              activeOpacity={0.85}
              style={
                code.every((digit) => digit !== "")
                  ? {
                      shadowColor: "#5B5FEF",
                      shadowOffset: { width: 0, height: 4 },
                      shadowOpacity: 0.3,
                      shadowRadius: 8,
                      elevation: 8,
                    }
                  : {}
              }
            >
              <Text
                className={`text-[17px] font-semibold ${
                  code.every((digit) => digit !== "")
                    ? "text-white"
                    : "text-gray-500"
                }`}
              >
                Verify Email
              </Text>
            </TouchableOpacity>

            {/* Resend Code */}
            <View className="items-center">
              <Text className="text-gray-500 text-[14px] mb-2">
                Didn't receive the code?
              </Text>
              <TouchableOpacity onPress={handleResend}>
                <Text className="text-[#5B5FEF] text-[16px] font-semibold">
                  Resend Code
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}
