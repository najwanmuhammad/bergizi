import BackButton from "../../components/BackButton";
import {
  CameraType,
  CameraView,
  FlashMode,
  useCameraPermissions,
} from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import { StatusBar } from "expo-status-bar";
import { Focus, Image, Zap } from "lucide-react-native";
import React, { useEffect, useRef, useState } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";

export default function ScanScreen() {
  const [facing, setFacing] = useState<CameraType>("back");
  const [flashMode, setFlashMode] = useState<FlashMode>("off");
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);

  // Request camera permissions on component mount
  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, [permission, requestPermission]);

  if (!permission) {
    // Camera permissions are still loading
    return (
      <View className="items-center justify-center flex-1 bg-primary-500">
        <Text className="text-lg text-white">Loading camera...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet
    return (
      <View className="items-center justify-center flex-1 px-6 bg-primary-500">
        <Text className="mb-6 text-lg text-center text-white">
          Kami membutuhkan izin kamera untuk melakukan scan produk
        </Text>
        <TouchableOpacity
          onPress={requestPermission}
          className="px-6 py-3 bg-white rounded-xl"
          activeOpacity={0.8}
        >
          <Text className="font-medium text-primary-500">Berikan Izin</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const toggleFlash = () => {
    setFlashMode((current) => (current === "off" ? "on" : "off"));
  };

  const handleScan = () => {
    // Handle scan functionality
    Alert.alert("Scan", "Scanning product...");
  };

  const handleGallery = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
      });

      if (!result.canceled) {
        // Handle selected image
        Alert.alert("Gallery", "Image selected from gallery");
      }
    } catch (error) {
      Alert.alert("Error", "Failed to open gallery");
    }
  };

  return (
    <View className="flex-1 bg-primary-500">
      <StatusBar style="light" />

      {/* Header */}
      <View className="flex-row items-center justify-between px-6 pt-12 pb-6">
        <BackButton />
        <Text className="text-xl text-white font-poppins-semibold">
          SCAN PRODUK
        </Text>
        <View className="w-12" />
      </View>

      {/* Camera Container */}
      <View className="flex-1 mx-6 mb-6">
        <View className="relative flex-1 overflow-hidden bg-white rounded-3xl">
          {/* Camera View */}
          <CameraView
            ref={cameraRef}
            style={{ flex: 1 }}
            facing={facing}
            flash={flashMode}
            className="flex-1"
          >
            {/* Flash Toggle Button */}
            <View className="absolute top-4 right-4">
              <TouchableOpacity
                onPress={toggleFlash}
                className={`w-12 h-12 rounded-full items-center justify-center ${
                  flashMode === "on" ? "bg-yellow-400" : "bg-gray-400"
                }`}
                activeOpacity={0.8}
              >
                <Zap
                  size={20}
                  color={flashMode === "on" ? "#000000" : "#ffffff"}
                  fill={flashMode === "on" ? "#000000" : "none"}
                />
              </TouchableOpacity>
            </View>

            {/* Scan Frame Overlay */}
            <View className="absolute inset-0 items-center justify-center">
              <View className="w-64 h-64 border-2 border-white border-dashed rounded-lg opacity-50" />
            </View>
          </CameraView>
        </View>

        {/* Bottom Controls */}
        <View className="flex-row items-center justify-between px-4 mt-8">
          {/* Gallery Button */}
          <TouchableOpacity
            onPress={handleGallery}
            className="items-center"
            activeOpacity={0.8}
          >
            <View className="items-center justify-center w-12 h-12 mb-2 bg-white/20 rounded-xl">
              <Image size={24} color="#ffffff" />
            </View>
            <Text className="text-sm text-white font-poppins-medium">
              Galeri
            </Text>
          </TouchableOpacity>

          {/* Scan Button */}
          <TouchableOpacity
            onPress={handleScan}
            className="items-center justify-center w-20 h-20 bg-white rounded-full"
            activeOpacity={0.8}
          >
            <View className="items-center justify-center w-12 h-12 rounded-full bg-primary-500">
              <Focus size={24} color="#ffffff" />
            </View>
          </TouchableOpacity>

          {/* Placeholder for balance */}
          <View className="w-12" />
        </View>
      </View>
    </View>
  );
}
