import { Feather, Ionicons } from "@expo/vector-icons";
import { Tabs, usePathname, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import DropdownModal from "../../components/ui/dropdown-modal";

export default function TabLayout() {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);

  const handleNewChat = () => {
    setShowModal(false);
    router.push("/chat/bioAI-bot");
  };

  const handleCreateBot = () => {
    setShowModal(false);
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

  return (
    <>
      <View style={{ flex: 1, opacity: showModal ? 0.3 : 1 }}>
        <Tabs
          screenOptions={{
            tabBarActiveTintColor: "#000",
            tabBarInactiveTintColor: "#9CA3AF",
            // headerShown: false,
            tabBarStyle: {
              backgroundColor: "#FFFFFF",
              borderTopWidth: 1,
              borderTopColor: "#E5E7EB",
              height: 88,
              paddingTop: 8,
              paddingBottom: 34,
            },
            tabBarLabelStyle: {
              fontSize: 12,
              fontWeight: "500",
              marginTop: 4,
            },
          }}
        >
          <Tabs.Screen
            name="index"
            options={{
              title: "All Chats",
              tabBarIcon: ({ color }) => (
                <Ionicons name="chatbubble-ellipses" size={24} color={color} />
              ),
              headerShown: true,
              header: () => (
                <View
                  className="bg-white border-b border-gray-100"
                  style={{ paddingTop: 40 }}
                >
                  <View className="flex-row items-center justify-between px-6 py-4">
                    <View className="w-8" />
                    <Text className="text-2xl font-bold">All chats</Text>
                    <TouchableOpacity
                      className="w-8 h-8 items-center justify-center"
                      onPress={() => setShowModal(true)}
                    >
                      <Feather name="plus-circle" size={24} color="black" />
                    </TouchableOpacity>
                  </View>
                </View>
              ),
            }}
          />
          <Tabs.Screen
            name="explore"
            options={{
              title: "Explore",
              tabBarIcon: ({ color }) => (
                <Ionicons name="search" size={24} color={color} />
              ),
            }}
          />
          <Tabs.Screen
            name="create"
            options={{
              title: "Create",
              tabBarIcon: ({ color }) => (
                <Ionicons name="add-circle" size={24} color={color} />
              ),
            }}
          />
          <Tabs.Screen
            name="message"
            options={{
              title: "Message",
              tabBarIcon: ({ color }) => (
                <Ionicons name="notifications" size={24} color={color} />
              ),
            }}
          />
          <Tabs.Screen
            name="me"
            options={{
              title: "Me",
              tabBarIcon: ({ color }) => (
                <Ionicons name="person" size={24} color={color} />
              ),
            }}
          />
        </Tabs>
      </View>

      <StatusBar style="dark" />

      {/* Dropdown Modal */}
      <DropdownModal
        visible={showModal}
        onClose={() => setShowModal(false)}
        options={dropdownOptions}
        title="What would you like to do?"
      />
    </>
  );
}
