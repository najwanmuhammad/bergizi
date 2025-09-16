import React from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Animated,
  Dimensions,
  TouchableWithoutFeedback,
} from "react-native";

const { height: screenHeight } = Dimensions.get("window");

interface FilterModalProps {
  visible: boolean;
  onClose: () => void;
}

interface CategoryButtonProps {
  title: string;
  isSelected?: boolean;
  onPress: () => void;
}

const CategoryButton: React.FC<CategoryButtonProps> = ({
  title,
  isSelected = false,
  onPress,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`px-4 py-2 rounded-full mr-2 mb-2 ${
        isSelected
          ? "bg-yellow-400 border-2 border-yellow-500"
          : "bg-gray-200 border border-gray-300"
      }`}
    >
      <Text
        className={`font-medium ${
          isSelected ? "text-gray-800" : "text-gray-600"
        }`}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const FilterModal: React.FC<FilterModalProps> = ({
  visible,
  onClose,
}) => {
  const [selectedPersonalisasi, setSelectedPersonalisasi] =
    React.useState<string>("Diabetes");
  const [selectedFokus, setSelectedFokus] = React.useState<string>("Low Sugar");

  const personalisasiOptions = [
    "General",
    "Weight Loss",
    "Weight Gain",
    "Diabetes",
    "Jantung",
  ];
  const fokusOptions = ["General", "High Protein", "Low Sugar"];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View className="flex-1 bg-black/50 justify-end">
          <TouchableWithoutFeedback onPress={() => {}}>
            <View
              className="bg-teal-700 rounded-t-3xl px-6 pt-4 pb-8"
              style={{ minHeight: screenHeight * 0.6 }}
            >
              {/* Header */}
              <View className="flex-row items-center justify-between mb-6">
                <TouchableOpacity onPress={onClose}>
                  <Text className="text-white text-base font-medium">
                    Batal
                  </Text>
                </TouchableOpacity>

                <Text className="text-white text-lg font-semibold">
                  Personalisasi Nutrisi
                </Text>

                <TouchableOpacity onPress={onClose}>
                  <Text className="text-white text-base font-medium">
                    Terapkan
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Description */}
              <Text className="text-white text-sm leading-6 mb-8 opacity-90">
                Tentukan kategori sesuai prioritas kesehatanmu untuk mendapatkan
                hasil scan, rekomendasi produk, dan tips nutrisi yang lebih
                relevan.
              </Text>

              {/* Kategori Personalisasi */}
              <View className="mb-8">
                <Text className="text-white text-lg font-semibold mb-4">
                  Kategori Personalisasi
                </Text>
                <View className="flex-row flex-wrap">
                  {personalisasiOptions.map((option) => (
                    <CategoryButton
                      key={option}
                      title={option}
                      isSelected={selectedPersonalisasi === option}
                      onPress={() => setSelectedPersonalisasi(option)}
                    />
                  ))}
                </View>
              </View>

              {/* Fokus Diet */}
              <View>
                <Text className="text-white text-lg font-semibold mb-4">
                  Fokus Diet
                </Text>
                <View className="flex-row flex-wrap">
                  {fokusOptions.map((option) => (
                    <CategoryButton
                      key={option}
                      title={option}
                      isSelected={selectedFokus === option}
                      onPress={() => setSelectedFokus(option)}
                    />
                  ))}
                </View>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default FilterModal;
