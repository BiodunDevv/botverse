import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";

export default function AuthScreen() {
  const router = useRouter();

  const handlePhoneAuth = () => {
    router.push("/auth/phone");
  };

  const handleEmailAuth = () => {
    router.push("/auth/email");
  };

  return (
    <View className="flex-1 bg-[#E8EAED]">
      {/* Avatar Section */}
      <View className="flex-1 items-center justify-center pt-12">
        <View className="w-56 h-56 rounded-full bg-white items-center justify-center shadow-xl">
          <Image
            source={require("../../assets/images/logo.png")}
            className="w-56 h-56 rounded-full"
            resizeMode="cover"
          />
        </View>
      </View>

      {/* Bottom Section: Welcome Text + Buttons */}
      <View className="px-8 pb-16">
        {/* Welcome Text */}
        <View className="mb-8">
          <Text className="text-[35px] font-bold text-gray-900 leading-tight mb-2">
            Welcome to{" "}
            <Text className="text-[35px] font-bold text-[#5B5FEF] leading-tight mb-2">
              BotVerse
            </Text>
          </Text>

          <Text className="text-[20px] text-gray-600 font-medium mt-1">
            Your home for AI companions
          </Text>
        </View>
        {/* Phone Number Button */}
        <TouchableOpacity
          onPress={handlePhoneAuth}
          className="bg-[#5B5FEF] rounded-full py-5 mb-4 flex-row items-center justify-center"
          activeOpacity={0.85}
          style={{
            shadowColor: "#5B5FEF",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 8,
          }}
        >
          <Ionicons
            name="call"
            size={20}
            color="white"
            style={{ marginRight: 12 }}
          />
          <Text className="text-white text-center text-[17px] font-semibold">
            Sign in with Phone Number
          </Text>
        </TouchableOpacity>

        {/* Email Button */}
        <TouchableOpacity
          onPress={handleEmailAuth}
          className="bg-white rounded-full py-5 mb-4 flex-row items-center justify-center"
          activeOpacity={0.85}
          style={{
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 3,
          }}
        >
          <MaterialIcons
            name="email"
            size={22}
            color="#5B5FEF"
            style={{ marginRight: 12 }}
          />
          <Text className="text-gray-900 text-[17px] font-medium">
            Continue with Email
          </Text>
        </TouchableOpacity>

        {/* Terms and Privacy */}
        <View className="items-center px-4 mt-4">
          <Text className="text-gray-500 text-[13px] text-center leading-5">
            By continuing, you agree to our{"\n"}
            <Text className="text-gray-900">User Agreement</Text> and{" "}
            <Text className="text-gray-900">Privacy Policy</Text>
          </Text>
        </View>
      </View>
    </View>
  );
}
