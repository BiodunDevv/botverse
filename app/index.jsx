import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import {
  ActivityIndicator,
  Animated,
  Easing,
  Image,
  Text,
  View,
} from "react-native";
import useAuthStore from "../store/useAuthStore";

export default function SplashScreen() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuthStore();

  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.85)).current;
  const logoRotate = useRef(new Animated.Value(0)).current;

  // Enhanced logo entrance animation
  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 800,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.timing(logoRotate, {
        toValue: 1,
        duration: 800,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start();
  }, [opacity, scale, logoRotate]);

  // Navigation after auth state known
  useEffect(() => {
    if (!isLoading) {
      const timer = setTimeout(() => {
        if (isAuthenticated) {
          router.replace("/(tabs)");
        } else {
          router.push("/auth/");
        }
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isLoading, isAuthenticated, router]);

  const rotate = logoRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <View className="flex-1 bg-[#E8EAED]">
      {/* Main Content */}
      <View className="flex-1 items-center justify-center px-8">
        <Animated.View className="items-center mb-16">
          {/* Logo with shadow container */}
          <View className="w-64 h-64 rounded-full bg-white items-center justify-center mb-8">
            <Image
              source={require("../assets/images/logo.png")}
              className="w-full h-full rounded-full"
              resizeMode="cover"
            />
          </View>

          {/* Brand Text */}
          <View className="items-center">
            <Text className="text-[48px] font-bold text-gray-900 mb-2 tracking-tight">
              BotVerse
            </Text>
            <Text className="text-[20px] text-gray-600 font-medium">
              Your AI Companion
            </Text>
          </View>
        </Animated.View>

        {/* Loading Indicator */}
        <Animated.View style={{ opacity }} className="items-center">
          <ActivityIndicator size="large" color="#5B5FEF" />
          <Text className="text-gray-500 text-base mt-4 font-medium">
            Loading your experience...
          </Text>
        </Animated.View>
      </View>

      {/* Footer */}
      <Animated.View style={{ opacity }} className="pb-12 items-center">
        <Text className="text-gray-400 text-xs tracking-wider">
          POWERED BY BOTVERSE
        </Text>
        <Text className="text-gray-400 text-xs mt-1">v1.0.0</Text>
      </Animated.View>
    </View>
  );
}
