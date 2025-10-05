import { ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function ExploreScreen() {
  const exploreItems = [
    {
      id: 1,
      title: "AI Chatbots",
      description: "Discover intelligent conversational AI",
      icon: "🤖",
      bgColor: "bg-purple-500",
    },
    {
      id: 2,
      title: "Machine Learning",
      description: "Explore ML models and algorithms",
      icon: "🧠",
      bgColor: "bg-green-500",
    },
    {
      id: 3,
      title: "Data Analytics",
      description: "Analyze and visualize your data",
      icon: "📊",
      bgColor: "bg-yellow-500",
    },
    {
      id: 4,
      title: "Automation",
      description: "Automate your workflow processes",
      icon: "⚡",
      bgColor: "bg-indigo-500",
    },
  ];

  return (
    <ScrollView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="px-6 pt-16 pb-8 bg-white">
        <View className="items-center">
          <View className="w-16 h-16 bg-purple-500 rounded-2xl items-center justify-center mb-4">
            <Text className="text-white text-2xl">🚀</Text>
          </View>
          <Text className="text-3xl font-bold text-gray-800 mb-2">Explore</Text>
          <Text className="text-gray-600 text-center">
            Discover amazing features and capabilities
          </Text>
        </View>
      </View>

      {/* Search Bar */}
      <View className="px-6 mb-6">
        <View className="bg-white rounded-xl p-4">
          <Text className="text-gray-500">
            🔍 Search for features, tools, and more...
          </Text>
        </View>
      </View>

      {/* Categories Grid */}
      <View className="px-6">
        <Text className="text-xl font-semibold text-gray-800 mb-4">
          Categories
        </Text>
        <View>
          {exploreItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              className="bg-white rounded-2xl p-6 mb-4"
            >
              <View className="flex-row items-center">
                <View
                  className={`w-12 h-12 ${item.bgColor} rounded-xl items-center justify-center mr-4`}
                >
                  <Text className="text-xl">{item.icon}</Text>
                </View>
                <View className="flex-1">
                  <Text className="text-lg font-semibold text-gray-800 mb-1">
                    {item.title}
                  </Text>
                  <Text className="text-gray-600 text-sm">
                    {item.description}
                  </Text>
                </View>
                <View className="w-8 h-8 bg-gray-100 rounded-full items-center justify-center">
                  <Text className="text-gray-400">→</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Featured Section */}
      <View className="px-6 mt-8 mb-8">
        <Text className="text-xl font-semibold text-gray-800 mb-4">
          Featured
        </Text>
        <View className="bg-blue-600 rounded-2xl p-6">
          <Text className="text-white text-xl font-bold mb-2">
            New AI Features
          </Text>
          <Text className="text-blue-100 mb-4">
            Check out our latest AI-powered tools and integrations
          </Text>
          <View className="bg-white/20 rounded-xl p-3 self-start">
            <Text className="text-white font-semibold">Learn More</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
