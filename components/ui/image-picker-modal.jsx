import { Modal, Pressable, Text, TouchableOpacity, View } from "react-native";

export default function ImagePickerModal({
  visible,
  onClose,
  onTakePhoto,
  onChooseGallery,
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable className="flex-1 justify-end" onPress={onClose}>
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

          {/* Description */}
          <View className="px-6 pb-4">
            <Text className="text-[15px] text-gray-500 text-center">
              This image will be used for the bot avatar.
            </Text>
          </View>

          {/* Take Photo Option */}
          <TouchableOpacity
            className="py-5 px-6 border-b border-gray-100 active:bg-gray-50"
            onPress={() => {
              onClose();
              setTimeout(() => onTakePhoto(), 300);
            }}
          >
            <Text className="text-[17px] font-medium text-gray-900 text-center">
              Take a new photo
            </Text>
          </TouchableOpacity>

          {/* Choose from Gallery Option */}
          <TouchableOpacity
            className="py-5 px-6 border-b border-gray-100 active:bg-gray-50"
            onPress={() => {
              onClose();
              setTimeout(() => onChooseGallery(), 300);
            }}
          >
            <Text className="text-[17px] font-medium text-gray-900 text-center">
              Choose from Gallery
            </Text>
          </TouchableOpacity>

          {/* Cancel Option */}
          <TouchableOpacity
            className="py-5 px-6 active:bg-gray-50"
            onPress={onClose}
            style={{ paddingBottom: 34 }}
          >
            <Text className="text-[17px] font-medium text-gray-900 text-center">
              Cancel
            </Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
