import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  FlatList,
  Modal,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function DropdownModal({
  visible,
  options = [],
  onClose,
  title = "Select Option",
}) {
  const renderItem = ({ item, index }) => (
    <TouchableOpacity
      className="flex-row items-center py-5 px-5 active:bg-gray-50"
      onPress={item.onPress}
      style={{
        borderBottomWidth: index < options.length - 1 ? 1 : 0,
        borderBottomColor: "#F3F4F6",
      }}
    >
      <View className="w-10 h-10 items-center justify-center mr-4">
        <Ionicons name={item.icon} size={24} color="#374151" />
      </View>
      <Text className="text-[17px] font-medium text-gray-900 flex-1">
        {item.label}
      </Text>
      <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
    </TouchableOpacity>
  );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable
        className="flex-1 justify-end"
        style={{ backgroundColor: "rgba(0, 0, 0, 0.4)" }}
        onPress={onClose}
      >
        <Pressable
          className="bg-white rounded-t-3xl"
          onPress={(e) => e.stopPropagation()}
          style={{
            shadowColor: "#000",
            shadowOffset: { width: 0, height: -4 },
            shadowOpacity: 0.1,
            shadowRadius: 12,
            elevation: 10,
          }}
        >
          {/* Handle Bar */}
          <View className="items-center pt-2 pb-3">
            <View className="w-10 h-1 bg-gray-300 rounded-full" />
          </View>

          {/* Header */}
          <View className="px-6 pb-2">
            <Text className="text-xl font-bold text-gray-900">{title}</Text>
          </View>

          {/* Options List */}
          <FlatList
            data={options}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 34 }}
          />
        </Pressable>
      </Pressable>
    </Modal>
  );
}
