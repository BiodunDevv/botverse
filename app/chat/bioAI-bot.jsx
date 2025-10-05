import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function BioAIChatScreen() {
  const router = useRouter();
  const scrollViewRef = useRef(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    // Scroll to bottom when messages change
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages]);

  const handleSend = () => {
    if (message.trim()) {
      const newMessage = {
        id: Date.now(),
        type: "user",
        text: message.trim(),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, newMessage]);
      setMessage("");
      Keyboard.dismiss();

      // Simulate bot response after a brief delay
      setTimeout(() => {
        const botResponse = {
          id: Date.now() + 1,
          type: "bot",
          text: "Thanks for your message! I'm here to help you with any questions you may have.",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, botResponse]);
      }, 1000);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-gray-100">
        <View className="flex-row items-center flex-1">
          <TouchableOpacity onPress={() => router.back()} className="mr-3">
            <Ionicons name="chevron-back" size={28} color="#000" />
          </TouchableOpacity>

          <View className="w-12 h-12 rounded-full bg-[#5DCCF5] items-center justify-center mr-3">
            <Image
              source={require("../../assets/images/logo.png")}
              className="w-12 h-12 rounded-full"
              resizeMode="cover"
            />
          </View>

          <View className="flex-1">
            <Text className="text-[17px] font-semibold text-gray-900">
              BioAI bot
            </Text>
            <Text className="text-[13px] text-gray-500">@Official</Text>
          </View>
        </View>

        <View className="flex-row items-center">
          <TouchableOpacity className="w-10 h-10 items-center justify-center mr-2">
            <Ionicons name="call" size={22} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity className="w-10 h-10 items-center justify-center mr-2">
            <Ionicons name="volume-high" size={22} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity className="w-10 h-10 items-center justify-center">
            <Ionicons name="ellipsis-horizontal" size={22} color="#000" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Chat Content */}
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={0}
      >
        {/* Messages Area */}
        <ScrollView
          ref={scrollViewRef}
          className="flex-1 bg-[#F5F5F7]"
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingTop: 24,
            paddingBottom: 16,
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Bot Avatar at top - only show when no messages */}
          {messages.length === 0 && (
            <View className="items-center mb-6">
              <View
                className="w-36 h-36 rounded-full overflow-hidden"
                style={{
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 8,
                  elevation: 5,
                }}
              >
                <Image
                  source={require("../../assets/images/logo.png")}
                  className="w-36 h-36"
                  resizeMode="cover"
                />
              </View>

              {/* Welcome Text */}
              <Text className="text-2xl font-bold text-gray-900 mt-6 mb-2">
                BioAI bot
              </Text>
              <Text className="text-[15px] text-gray-500 text-center px-8">
                Hi! I'm BioAI bot. How can I help you today?
              </Text>

              {/* Suggestion Chips */}
              <View className="flex-row flex-wrap justify-center mt-8 gap-2 px-4">
                <TouchableOpacity
                  className="bg-white rounded-full px-5 py-3 border border-gray-200"
                  onPress={() => setMessage("Tell me about yourself")}
                >
                  <Text className="text-[14px] text-gray-700">
                    Tell me about yourself
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  className="bg-white rounded-full px-5 py-3 border border-gray-200"
                  onPress={() => setMessage("What can you do?")}
                >
                  <Text className="text-[14px] text-gray-700">
                    What can you do?
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  className="bg-white rounded-full px-5 py-3 border border-gray-200"
                  onPress={() => setMessage("Help me get started")}
                >
                  <Text className="text-[14px] text-gray-700">
                    Help me get started
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* Messages */}
          {messages.map((msg) => (
            <View
              key={msg.id}
              className={`mb-2 ${msg.type === "user" ? "items-end" : "items-start"}`}
            >
              <View
                className={`max-w-[75%] px-4 py-3 ${
                  msg.type === "user"
                    ? "bg-[#5B5FEF] rounded-[20px]"
                    : "bg-white rounded-[20px]"
                }`}
                style={{
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.08,
                  shadowRadius: 3,
                  elevation: 2,
                }}
              >
                <Text
                  className={`text-[15px] leading-[22px] ${
                    msg.type === "user" ? "text-white" : "text-gray-900"
                  }`}
                >
                  {msg.text}
                </Text>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Input Area */}
        <View
          className="bg-white border-t border-gray-100"
          style={{
            shadowColor: "#000",
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.05,
            shadowRadius: 4,
            elevation: 5,
          }}
        >
          <View className="flex-row items-center px-4 py-3">
            <View className="flex-1 flex-row items-center bg-[#F5F5F7] rounded-full px-4 py-2">
              <TextInput
                className="flex-1 text-[15px] text-gray-900 py-2"
                placeholder="Send message..."
                placeholderTextColor="#9CA3AF"
                value={message}
                onChangeText={setMessage}
                onSubmitEditing={handleSend}
                returnKeyType="send"
                multiline={false}
                maxLength={500}
              />

              <TouchableOpacity
                className="w-9 h-9 items-center justify-center ml-2"
                onPress={() => {}}
              >
                <Ionicons name="mic-outline" size={24} color="#6B7280" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              className="w-10 h-10 items-center justify-center ml-2"
              onPress={handleSend}
              disabled={!message.trim()}
            >
              <Ionicons
                name="add-circle"
                size={34}
                color={message.trim() ? "#5B5FEF" : "#D1D5DB"}
              />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
