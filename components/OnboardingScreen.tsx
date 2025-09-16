import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";

interface OnboardingScreenProps {
  image: any;
  title: string;
  subtitle: string;
  activeIndex: number;
  total: number;
  buttonText: string;
  onNext: () => void;
}

export default function OnboardingScreen({
  image,
  title,
  subtitle,
  activeIndex,
  total,
  buttonText,
  onNext,
}: OnboardingScreenProps) {
  return (
    <View className="items-center justify-between flex-1 px-6 py-10 bg-white">
      {/* Image */}
      <View className="justify-center flex-1">
        <Image source={image} className="w-72 h-72" resizeMode="contain" />
      </View>

      {/* Text */}
      <View className="items-center px-4">
        <Text className="mb-3 text-xl text-center text-black font-poppins-bold">
          {title}
        </Text>
        <Text className="text-base text-center text-gray-600 font-poppins">
          {subtitle}
        </Text>
      </View>

      {/* Slider Indicator */}
      <View className="flex-row mt-6 space-x-2">
        {Array.from({ length: total }).map((_, i) => (
          <View
            key={i}
            className={`w-3 h-3 rounded-full ${
              i === activeIndex ? "bg-primary-500" : "bg-gray-300"
            }`}
          />
        ))}
      </View>

      {/* Button */}
      <TouchableOpacity onPress={onNext} className="mt-6">
        <Text className="text-base text-primary-600 font-poppins-semibold">
          {buttonText}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
