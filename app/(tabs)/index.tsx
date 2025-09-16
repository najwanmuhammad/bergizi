import { FileText, QrCode, Settings, Target } from "lucide-react-native";
import React, { useState } from "react";
import { Image, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Import components
import FilterModal from "../../components/FilterModal";
import NutritionCard from "../../components/NutritionCard";
import PrimaryButton from "../../components/PrimaryButton";
import ProgressCard from "../../components/ProgressCard";
import SquareButton from "../../components/SquareButton";

const HomeScreen: React.FC = () => {
  const [isPersonalisasiModalVisible, setIsPersonalisasiModalVisible] =
    useState(false);

  const handleScanProduct = (): void => {
    console.log("Scan product pressed");
  };

  const handleRiwayatKonsumsi = (): void => {
    console.log("Riwayat Konsumsi pressed");
  };

  const handleTargetNutrisi = (): void => {
    console.log("Target Nutrisi pressed");
  };

  const handlePersonalisasi = (): void => {
    setIsPersonalisasiModalVisible(true);
  };

  const handleClosePersonalisasiModal = (): void => {
    setIsPersonalisasiModalVisible(false);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1 px-4">
        {/* Header */}
        <View className="flex-row items-center justify-between pt-4 pb-6">
          <View className="flex-row items-center">
            {/* Profile Picture */}
            <View className="w-12 h-12 rounded-full bg-gray-300 mr-3 overflow-hidden">
              <Image
                source={{ uri: "https://via.placeholder.com/48x48" }}
                className="w-full h-full"
                resizeMode="cover"
              />
            </View>
            {/* Greeting Text */}
            <View>
              <Text className="text-gray-800 text-base font-medium">
                Hai, Muhammad Najwan!
              </Text>
              <Text className="text-gray-600 text-sm">
                Yuk cek nutrisi harianmu!
              </Text>
            </View>
          </View>
        </View>

        {/* Scan Product Container */}
        <View className="bg-teal-700 rounded-xl p-6 mb-4">
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-1">
              <Text className="text-white text-lg font-semibold mb-2">
                Scan Produkmu Sekarang!
              </Text>
              <Text className="text-white text-sm opacity-90">
                Dapatkan informasi gizi lengkap hanya{"\n"}dengan sekali foto
              </Text>
            </View>
            {/* QR Code Icon */}
            <View className="w-12 h-12 border-2 border-white border-dashed rounded-lg items-center justify-center">
              <QrCode size={24} color="white" />
            </View>
          </View>

          <PrimaryButton text="SCAN PRODUK" onPress={handleScanProduct} />
        </View>

        {/* Three Square Buttons */}
        <View className="flex-row mb-4">
          <SquareButton
            icon={FileText}
            title="Riwayat"
            subtitle="Konsumsi"
            onPress={handleRiwayatKonsumsi}
          />
          <SquareButton
            icon={Target}
            title="Target"
            subtitle="Nutrisi"
            onPress={handleTargetNutrisi}
          />
          <SquareButton
            icon={Settings}
            title="Personalisasi"
            subtitle="Nutrisi"
            onPress={handlePersonalisasi}
          />
        </View>

        {/* Progress Card */}
        <ProgressCard progress={45} />

        {/* Nutrition Cards */}
        <View className="flex-row mb-6">
          <NutritionCard
            title="Gula"
            current={18}
            total={30}
            unit="g"
            color="yellow"
          />
          <NutritionCard
            title="Garam (Natrium)"
            current={700}
            total={2000}
            unit="mg"
            color="yellow"
          />
        </View>
      </ScrollView>

      {/* Personalisasi Modal */}
      <FilterModal
        visible={isPersonalisasiModalVisible}
        onClose={handleClosePersonalisasiModal}
      />
    </SafeAreaView>
  );
};

export default HomeScreen;
