import React from "react";
import { TouchableOpacity, View } from "react-native";
import { ArrowLeft } from "lucide-react-native";
import { useRouter } from "expo-router";

type BackButtonProps = {
  fixed?: boolean;
};

const BackButton = ({ fixed = false }: BackButtonProps) => {
  const router = useRouter();

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => router.back()}
      className={`rounded-2xl bg-white p-2 shadow-md shadow-black/20 ${
        fixed ? "absolute left-4 top-4 z-50" : ""
      }`}
    >
      <View className="items-center justify-center">
        <ArrowLeft size={24} color="black" strokeWidth={2} />
      </View>
    </TouchableOpacity>
  );
};

export default BackButton;
