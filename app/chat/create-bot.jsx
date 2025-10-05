import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ImagePickerModal from "../../components/ui/image-picker-modal";

export default function CreateBotScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [botName, setBotName] = useState("");
  const [prompt, setPrompt] = useState("");
  const [voice, setVoice] = useState("RadiantMaiden");
  const [language, setLanguage] = useState("English");
  const [publicity, setPublicity] = useState("Anyone");
  const [showImagePicker, setShowImagePicker] = useState(false);
  const [botImage, setBotImage] = useState(null);

  // Listen for selected voice from voice picker
  useEffect(() => {
    if (params.selectedVoice) {
      setVoice(params.selectedVoice);
    }
  }, [params.selectedVoice]);

  const handleRemoveImage = () => {
    setBotImage(null);
  };

  const handleTakePhoto = async () => {
    try {
      // Request permission first
      const permissionResult =
        await ImagePicker.requestCameraPermissionsAsync();

      if (permissionResult.granted === false) {
        alert("Camera permission is required!");
        return;
      }

      // Launch camera
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
      });

      console.log("Camera result:", result);

      if (!result.canceled && result.assets && result.assets[0]) {
        console.log("Setting image:", result.assets[0].uri);
        setBotImage(result.assets[0].uri);
      }
    } catch (error) {
      console.error("Error taking photo:", error);
      alert("Failed to take photo: " + error.message);
    }
  };

  const handleChooseGallery = async () => {
    try {
      // Request permission first
      const permissionResult =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (permissionResult.granted === false) {
        alert("Gallery permission is required!");
        return;
      }

      // Launch image library
      const result = await ImagePicker.launchImageLibraryAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
      });

      console.log("Gallery result:", result);

      if (!result.canceled && result.assets && result.assets[0]) {
        console.log("Setting image:", result.assets[0].uri);
        setBotImage(result.assets[0].uri);
      }
    } catch (error) {
      console.error("Error choosing from gallery:", error);
      alert("Failed to choose image: " + error.message);
    }
  };

  const handleCreateBot = () => {
    console.log("Creating bot:", {
      botName,
      prompt,
      voice,
      language,
      publicity,
      botImage,
    });
    // Navigate back or show success
    router.back();
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View style={{ flex: 1 }}>
        {/* Header */}
        <View className="flex-row items-center justify-between px-6 py-2 border-b border-gray-100">
          <TouchableOpacity
            onPress={() => router.back()}
            className="w-10 h-10 items-center justify-center -ml-2"
          >
            <Ionicons name="close" size={28} color="#000" />
          </TouchableOpacity>

          <Text className="text-xl font-bold text-gray-900">Create a bot</Text>

          <View className="w-10" />
        </View>

        <KeyboardAvoidingView
          className="flex-1"
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
            {/* Bot Avatar Section */}
            <View className="items-center py-8">
              <View className="relative">
                <View className="w-32 h-32 rounded-full bg-[#E8E5FF] items-center justify-center overflow-hidden">
                  {botImage ? (
                    <Image
                      source={{ uri: botImage }}
                      className="w-full h-full"
                      resizeMode="cover"
                    />
                  ) : (
                    <Ionicons name="happy-outline" size={64} color="#D1C4E9" />
                  )}
                </View>

                {/* Edit/Change Button */}
                <TouchableOpacity
                  className="absolute bottom-0 right-0 w-14 h-14 bg-[#5B5FEF] rounded-full items-center justify-center"
                  onPress={() => setShowImagePicker(true)}
                  style={{
                    shadowColor: "#5B5FEF",
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.3,
                    shadowRadius: 8,
                    elevation: 5,
                  }}
                >
                  <Ionicons
                    name={botImage ? "camera-outline" : "create-outline"}
                    size={24}
                    color="#FFF"
                  />
                </TouchableOpacity>

                {/* Remove Button - Only show when image exists */}
                {botImage && (
                  <TouchableOpacity
                    className="absolute -top-2 -right-2 w-10 h-10 bg-red-500 rounded-full items-center justify-center"
                    onPress={handleRemoveImage}
                    style={{
                      shadowColor: "#EF4444",
                      shadowOffset: { width: 0, height: 4 },
                      shadowOpacity: 0.3,
                      shadowRadius: 8,
                      elevation: 5,
                    }}
                  >
                    <Ionicons name="close" size={20} color="#FFF" />
                  </TouchableOpacity>
                )}
              </View>

              {/* Helper Text */}
              <Text className="text-gray-500 text-sm mt-3">
                {botImage
                  ? "Tap camera to change or X to remove"
                  : "Tap to add bot avatar"}
              </Text>
            </View>

            {/* Form Fields */}
            <View className="px-6">
              {/* Name Field */}
              <View className="mb-6">
                <Text className="text-lg font-semibold text-gray-900 mb-3">
                  Name
                </Text>
                <TextInput
                  className="bg-[#F5F5F7] rounded-2xl px-4 py-4 text-[15px] text-gray-900"
                  placeholder="BotQN0K1T00OU"
                  placeholderTextColor="#9CA3AF"
                  value={botName}
                  onChangeText={setBotName}
                />
              </View>

              {/* Prompt Field */}
              <View className="mb-6">
                <Text className="text-lg font-semibold text-gray-900 mb-3">
                  Prompt
                </Text>
                <TextInput
                  className="bg-[#F5F5F7] rounded-2xl px-4 py-4 text-[15px] text-gray-700 min-h-[120px]"
                  placeholder="e.g. You are the CatBot. You will try to respond to the user's questions, but you get easily distracted."
                  placeholderTextColor="#9CA3AF"
                  value={prompt}
                  onChangeText={setPrompt}
                  multiline
                  textAlignVertical="top"
                />
              </View>

              {/* Voice Option */}
              <TouchableOpacity 
                className="flex-row items-center justify-between py-4 mb-4"
                onPress={() => router.push({
                  pathname: "/chat/voice-picker",
                  params: { currentVoice: voice }
                })}
              >
                <View className="flex-row items-center flex-1">
                  <View className="w-12 h-12 bg-[#5B5FEF] rounded-full items-center justify-center mr-4">
                    <Ionicons name="volume-high" size={24} color="#FFF" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-[17px] font-semibold text-gray-900">
                      Voice
                    </Text>
                  </View>
                  <View className="flex-row items-center">
                    <Text className="text-[15px] text-gray-500 mr-2">
                      {voice}
                    </Text>
                    <Ionicons
                      name="chevron-forward"
                      size={20}
                      color="#9CA3AF"
                    />
                  </View>
                </View>
              </TouchableOpacity>

              {/* Language Option */}
              <TouchableOpacity className="flex-row items-center justify-between py-4 mb-4">
                <View className="flex-row items-center flex-1">
                  <View className="w-12 h-12 bg-[#00BCD4] rounded-full items-center justify-center mr-4">
                    <Ionicons name="globe-outline" size={24} color="#FFF" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-[17px] font-semibold text-gray-900">
                      Language
                    </Text>
                  </View>
                  <View className="flex-row items-center">
                    <Text className="text-[15px] text-gray-500 mr-2">
                      {language}
                    </Text>
                    <Ionicons
                      name="chevron-forward"
                      size={20}
                      color="#9CA3AF"
                    />
                  </View>
                </View>
              </TouchableOpacity>

              {/* Publicity Option */}
              <TouchableOpacity className="flex-row items-center justify-between py-4 mb-8">
                <View className="flex-row items-center flex-1">
                  <View className="w-12 h-12 bg-[#FF9800] rounded-full items-center justify-center mr-4">
                    <Ionicons name="settings-outline" size={24} color="#FFF" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-[17px] font-semibold text-gray-900">
                      Publicity
                    </Text>
                  </View>
                  <View className="flex-row items-center">
                    <Text className="text-[15px] text-gray-500 mr-2">
                      {publicity}
                    </Text>
                    <Ionicons
                      name="chevron-forward"
                      size={20}
                      color="#9CA3AF"
                    />
                  </View>
                </View>
              </TouchableOpacity>
            </View>
          </ScrollView>

          {/* Create Button */}
          <View className="px-6 pt-4 bg-white border-t border-gray-100">
            <TouchableOpacity
              className="bg-[#5B5FEF] rounded-full py-4 items-center"
              onPress={handleCreateBot}
              style={{
                shadowColor: "#5B5FEF",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 5,
              }}
            >
              <Text className="text-white text-[17px] font-semibold">
                Create bot
              </Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </View>

      {/* Dark Overlay */}
      {showImagePicker && (
        <View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
          }}
        />
      )}

      {/* Image Picker Modal */}
      <ImagePickerModal
        visible={showImagePicker}
        onClose={() => setShowImagePicker(false)}
        onTakePhoto={handleTakePhoto}
        onChooseGallery={handleChooseGallery}
      />
    </SafeAreaView>
  );
}
