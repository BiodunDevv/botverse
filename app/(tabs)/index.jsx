import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import DropdownModal from "../../components/ui/dropdown-modal";

export default function ChatListScreen() {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);

  const chatBots = [
    {
      id: 1,
      name: "BioAI bot",
      badge: "✓ Official",
      description: "Psychologist that always here for you.",
      avatar: require("../../assets/images/logo.png"),
      avatarBg: "#5DCCF5",
    },
    {
      id: 2,
      name: "Creative WritingsE",
      description: "Hello! I can provide assistance with your...",
      avatar: null,
      avatarBg: "#FF6B9D",
    },
    {
      id: 3,
      name: "RealVisXL",
      description: "Generate photo-realistic pictures with Re...",
      avatar: null,
      avatarBg: "#8B5CF6",
    },
    {
      id: 4,
      name: "MrTeacherGPT",
      description: "I will help you learn anything you need h...",
      avatar: null,
      avatarBg: "#10B981",
    },
    {
      id: 5,
      name: "Image Creators",
      description: "Describe the image you want to create.",
      avatar: null,
      avatarBg: "#3B82F6",
    },
    {
      id: 6,
      name: "Photo CreateE",
      description: "This bot generates realistic, stock photo...",
      avatar: null,
      avatarBg: "#F59E0B",
    },
    {
      id: 7,
      name: "PsychologicalExpert",
      description: "Expert in Psychology",
      avatar: null,
      avatarBg: "#EF4444",
    },
    {
      id: 8,
      name: "Doctorsage",
      description: "Dr Sage answers uni med questions in a...",
      avatar: null,
      avatarBg: "#06B6D4",
    },
    {
      id: 9,
      name: "Mrstherapist",
      description: "Your very own therapist with relationship...",
      avatar: null,
      avatarBg: "#8B5CF6",
    },
  ];

  const handleNewChat = () => {
    setShowModal(false);
    // Navigate to new chat with BioAI bot
    router.push("/chat/bioAI-bot");
  };

  const handleCreateBot = () => {
    setShowModal(false);
    // Navigate to create bot page
    router.push("/chat/create-bot");
  };

  const dropdownOptions = [
    {
      id: "new-chat",
      label: "New Chat",
      icon: "chatbubble-outline",
      onPress: handleNewChat,
    },
    {
      id: "create-bot",
      label: "Create Bot",
      icon: "construct-outline",
      onPress: handleCreateBot,
    },
  ];

  const handleChatPress = (bot) => {
    if (bot.id === 1) {
      router.push("/chat/bioAI-bot");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center justify-between px-6 py-4">
        <View />
        <Text className="text-2xl font-bold">All chats</Text>
        <TouchableOpacity
          className="w-8 h-8 items-center justify-center"
          onPress={() => setShowModal(true)}
        >
          <Feather name="plus-circle" size={24} color="black" />
        </TouchableOpacity>
      </View>

      {/* Chat List */}
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {chatBots.map((bot) => (
          <TouchableOpacity
            key={bot.id}
            className="flex-row items-center px-6 py-4 active:bg-gray-50"
            onPress={() => handleChatPress(bot)}
          >
            {/* Avatar */}
            <View
              className="w-12 h-12 rounded-full items-center justify-center mr-4"
              style={{ backgroundColor: bot.avatarBg }}
            >
              {bot.avatar ? (
                <Image
                  source={bot.avatar}
                  className="w-12 h-12 rounded-full"
                  resizeMode="cover"
                />
              ) : (
                <View className="w-6 h-6 bg-white/20 rounded-full" />
              )}
            </View>

            {/* Content */}
            <View className="flex-1">
              <View className="flex-row items-center mb-1">
                <Text className="text-[17px] font-semibold mr-2">
                  {bot.name}
                </Text>
                {bot.badge && (
                  <Text className="text-[13px] font-medium text-blue-500">
                    {bot.badge}
                  </Text>
                )}
              </View>
              <Text className="text-[15px] text-gray-500 leading-5">
                {bot.description}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Dropdown Modal */}
      <DropdownModal
        visible={showModal}
        onClose={() => setShowModal(false)}
        options={dropdownOptions}
        title="What would you like to do?"
      />
    </SafeAreaView>
  );
}
