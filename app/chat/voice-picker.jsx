import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  FlatList,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const voiceOptions = [
  {
    id: "1",
    name: "JoyfulLady",
    description: "Female | youth | cheerful",
    category: "Official",
    avatar: require("../../assets/images/logo.png"),
  },
  {
    id: "2",
    name: "RadiantMaiden",
    description: "Female | young girl | gentle",
    category: "Official",
    avatar: require("../../assets/images/logo.png"),
  },
  {
    id: "3",
    name: "EnergeticYouth",
    description: "man | youth | professional",
    category: "Official",
    avatar: require("../../assets/images/logo.png"),
  },
  {
    id: "4",
    name: "ActiveTeen",
    description: "Man | young boy | active",
    category: "Official",
    avatar: require("../../assets/images/logo.png"),
  },
  {
    id: "5",
    name: "ShiningSister",
    description: "Female | youth | gentle",
    category: "Official",
    avatar: require("../../assets/images/logo.png"),
  },
  {
    id: "6",
    name: "BossMan",
    description: "man | youth | professional",
    category: "Official",
    avatar: require("../../assets/images/logo.png"),
  },
  {
    id: "7",
    name: "GlowingGal",
    description: "Female | youth | gentle",
    category: "Official",
    avatar: require("../../assets/images/logo.png"),
  },
  {
    id: "8",
    name: "GentleMom",
    description: "Female | mature | gentle",
    category: "Official",
    avatar: require("../../assets/images/logo.png"),
  },
  {
    id: "9",
    name: "WiseTeacher",
    description: "Male | mature | professional",
    category: "Official",
    avatar: require("../../assets/images/logo.png"),
  },
  {
    id: "10",
    name: "SweetGirl",
    description: "Female | young | sweet",
    category: "Girls",
    avatar: require("../../assets/images/logo.png"),
  },
];

export default function VoicePickerScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const currentVoice = params.currentVoice || "RadiantMaiden";

  const [selectedVoice, setSelectedVoice] = useState(currentVoice);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("Official");

  const tabs = ["Official", "Girls", "Boys", "Accents", "Characters"];

  const filteredVoices = voiceOptions.filter((voice) =>
    voice.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDone = () => {
    // Navigate back with the selected voice as a parameter
    router.push({
      pathname: "/chat/create-bot",
      params: { selectedVoice },
    });
  };

  const renderVoiceItem = ({ item }) => (
    <TouchableOpacity
      className="flex-row items-center px-6 py-4 active:bg-gray-50"
      onPress={() => setSelectedVoice(item.name)}
    >
      {/* Avatar */}
      <View className="w-14 h-14 rounded-full overflow-hidden mr-4 bg-gray-200">
        <Image
          source={item.avatar}
          className="w-full h-full"
          resizeMode="cover"
        />
      </View>

      {/* Content */}
      <View className="flex-1">
        <Text className="text-[17px] font-semibold text-gray-900 mb-1">
          {item.name}
        </Text>
        <Text className="text-[14px] text-gray-500">{item.description}</Text>
      </View>

      {/* Checkmark */}
      {selectedVoice === item.name && (
        <Ionicons name="checkmark" size={24} color="#5B5FEF" />
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-2 border-b border-gray-100">
        <TouchableOpacity
          onPress={() => router.back()}
          className="px-2 py-2"
        >
          <Text className="text-[17px] text-gray-900">Cancel</Text>
        </TouchableOpacity>

        <Text className="text-[17px] font-semibold text-gray-900">
          Bot Voice
        </Text>

        <TouchableOpacity onPress={handleDone} className="px-2 py-2">
          <Text className="text-[17px] font-semibold text-[#5B5FEF]">
            Done
          </Text>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View className="px-4 pt-3 pb-2">
        <View className="flex-row items-center bg-gray-100 rounded-xl px-3 py-2">
          <Ionicons name="play" size={20} color="#5B5FEF" />
          <TextInput
            className="flex-1 ml-2 text-[15px] text-gray-900"
            placeholder="EnergeticYouth"
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Ionicons name="close-circle" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {/* Tabs */}
      <View className="border-b border-gray-200">
        <FlatList
          horizontal
          data={tabs}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              className="mr-6 pb-3"
              onPress={() => setActiveTab(item)}
            >
              <Text
                className={`text-[15px] font-medium ${
                  activeTab === item ? "text-gray-900" : "text-gray-500"
                }`}
              >
                {item}
              </Text>
              {activeTab === item && (
                <View className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#5B5FEF]" />
              )}
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Voice List */}
      <FlatList
        data={filteredVoices}
        keyExtractor={(item) => item.id}
        renderItem={renderVoiceItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
}
