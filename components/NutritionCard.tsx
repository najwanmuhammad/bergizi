import React from "react";
import { View, Text } from "react-native";

type ColorVariant = "yellow" | "blue";

interface NutritionCardProps {
  title: string;
  current: number;
  total: number;
  unit: string;
  color?: ColorVariant;
}

const NutritionCard: React.FC<NutritionCardProps> = ({
  title,
  current,
  total,
  unit,
  color = "yellow",
}) => {
  const percentage = total > 0 ? (current / total) * 100 : 0;

  const colorClasses: Record<ColorVariant, string> = {
    yellow: "bg-yellow-400",
    blue: "bg-blue-400",
  };

  return (
    <View className="bg-teal-700 rounded-xl p-4 flex-1 mx-1">
      <Text className="text-white text-base font-semibold mb-3">{title}</Text>

      {/* Progress Bar */}
      <View className="bg-gray-600 rounded-full h-2 mb-3">
        <View
          className={`${colorClasses[color]} rounded-full h-2`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </View>

      <Text className="text-white text-lg font-bold">
        {current} {unit} / {total} {unit}
      </Text>
    </View>
  );
};

export default NutritionCard;
