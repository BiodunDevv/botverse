import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Dimensions, Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function ImageCropScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const imageUri = params.imageUri;
  const [zoom, setZoom] = useState(180);
  const [rotation, setRotation] = useState(0);

  const handleDone = () => {
    // Here you would process the cropped image
    console.log("Cropping done with zoom:", zoom, "rotation:", rotation);
    router.back();
  };

  const handleRotate = () => {
    setRotation((prev) => (prev + 90) % 360);
  };

  const handleZoom = () => {
    // Toggle between zoom levels
    setZoom((prev) => (prev === 180 ? 100 : 180));
  };

  return (
    <SafeAreaView className="flex-1 bg-[#2A2A3E]">
      {/* Header */}
      <View className="flex-row items-center justify-between px-6 py-2">
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-10 h-10 items-center justify-center -ml-2"
        >
          <Ionicons name="close" size={28} color="#FFF" />
        </TouchableOpacity>

        <Text className="text-xl font-semibold text-white">Crop</Text>

        <TouchableOpacity
          onPress={handleDone}
          className="w-10 h-10 items-center justify-center -mr-2"
        >
          <Ionicons name="checkmark" size={32} color="#FFF" />
        </TouchableOpacity>
      </View>

      {/* Crop Area */}
      <View className="flex-1 items-center justify-center">
        {/* Cropping Grid Overlay */}
        <View
          className="relative items-center justify-center"
          style={{
            width: SCREEN_WIDTH - 32,
            height: SCREEN_WIDTH - 32,
          }}
        >
          {/* Actual Image */}
          <View
            className="w-full h-full rounded-2xl overflow-hidden"
            style={{
              transform: [{ rotate: `${rotation}deg` }, { scale: zoom / 100 }],
            }}
          >
            {imageUri ? (
              <Image
                source={{ uri: imageUri }}
                className="w-full h-full"
                resizeMode="cover"
              />
            ) : (
              <View className="w-full h-full bg-gradient-to-br from-purple-400 to-orange-300 items-center justify-center">
                <Ionicons name="image-outline" size={64} color="#FFF" />
              </View>
            )}
          </View>

          {/* Grid Overlay */}
          <View className="absolute inset-0 border-2 border-white">
            {/* Vertical Lines */}
            <View className="absolute left-[33.33%] top-0 bottom-0 w-px bg-white/50" />
            <View className="absolute left-[66.66%] top-0 bottom-0 w-px bg-white/50" />

            {/* Horizontal Lines */}
            <View className="absolute top-[33.33%] left-0 right-0 h-px bg-white/50" />
            <View className="absolute top-[66.66%] left-0 right-0 h-px bg-white/50" />
          </View>

          {/* Corner Handles */}
          <View className="absolute -top-1 -left-1 w-8 h-8 border-l-4 border-t-4 border-white" />
          <View className="absolute -top-1 -right-1 w-8 h-8 border-r-4 border-t-4 border-white" />
          <View className="absolute -bottom-1 -left-1 w-8 h-8 border-l-4 border-b-4 border-white" />
          <View className="absolute -bottom-1 -right-1 w-8 h-8 border-r-4 border-b-4 border-white" />
        </View>
      </View>

      {/* Bottom Controls */}
      <View className="bg-white rounded-t-3xl pb-8">
        {/* Zoom Slider */}
        <View className="px-6 pt-6 pb-4">
          <Text className="text-[22px] font-bold text-red-500 text-center mb-4">
            {zoom}%
          </Text>

          {/* Slider Track */}
          <View className="relative h-12 items-center justify-center">
            <View className="absolute h-0.5 bg-gray-200 left-0 right-0" />

            {/* Slider Markers */}
            <View className="flex-row justify-between absolute left-0 right-0">
              {Array.from({ length: 19 }).map((_, i) => (
                <View
                  key={i}
                  className={`w-0.5 ${i === 9 ? "h-6 bg-red-500" : "h-3 bg-gray-300"}`}
                />
              ))}
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View className="flex-row items-center justify-around px-6 pt-2">
          {/* Rotate Button */}
          <TouchableOpacity
            className="items-center py-2"
            onPress={handleRotate}
          >
            <View className="w-14 h-14 items-center justify-center mb-2">
              <Ionicons name="sync-outline" size={32} color="#000" />
            </View>
            <Text className="text-[15px] font-medium text-gray-900">
              Rotate
            </Text>
          </TouchableOpacity>

          {/* Zoom Button */}
          <TouchableOpacity className="items-center py-2" onPress={handleZoom}>
            <View className="w-14 h-14 items-center justify-center mb-2">
              <Ionicons name="expand-outline" size={32} color="#FF0000" />
            </View>
            <Text className="text-[15px] font-medium text-gray-900">Zoom</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
