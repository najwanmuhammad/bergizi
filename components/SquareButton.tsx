import React from "react";
import { TouchableOpacity, Text, View } from "react-native";
import { LucideIcon } from "lucide-react-native";

interface SquareButtonProps {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  onPress: () => void;
  className?: string;
}

const SquareButton: React.FC<SquareButtonProps> = ({
  icon: Icon,
  title,
  subtitle = "",
  onPress,
  className = "",
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`bg-teal-700 rounded-xl p-4 items-center justify-center flex-1 mx-1 ${className}`}
      activeOpacity={0.8}
    >
      <View className="bg-teal-600 rounded-lg p-3 mb-2">
        <Icon size={24} color="white" />
      </View>
      <Text className="text-white text-xs font-medium text-center leading-4">
        {title}
      </Text>
      {subtitle && (
        <Text className="text-white text-xs font-medium text-center leading-4">
          {subtitle}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default SquareButton;
