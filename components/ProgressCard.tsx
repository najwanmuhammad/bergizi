import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Eye } from "lucide-react-native";

interface ProgressCardProps {
  progress?: number;
}

const ProgressCard: React.FC<ProgressCardProps> = ({ progress = 45 }) => {
  const circumference = 2 * Math.PI * 45; // radius = 45
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <View className="bg-teal-700 rounded-xl p-6 mb-4">
      <Text className="text-white text-lg font-semibold mb-4">
        Progres Nutrisi Hari Ini
      </Text>

      <View className="flex-row items-center">
        {/* Progress Circle */}
        <View className="relative w-24 h-24 mr-6">
          <View className="w-24 h-24 rounded-full bg-gray-300 opacity-30" />
          <View
            className="absolute top-0 left-0 w-24 h-24 rounded-full border-4 border-yellow-400"
            style={{
              borderTopColor: "#facc15",
              borderRightColor: "#facc15",
              borderBottomColor: "transparent",
              borderLeftColor: "transparent",
              transform: [{ rotate: `${(progress / 100) * 360}deg` }],
            }}
          />
          <View className="absolute inset-0 items-center justify-center">
            <Text className="text-white text-xl font-bold">{progress}%</Text>
          </View>
        </View>

        {/* Legend */}
        <View className="flex-1">
          <View className="flex-row items-center mb-2">
            <View className="w-3 h-3 rounded-full bg-gray-400 mr-2" />
            <Text className="text-white text-sm">Target Nutrisi</Text>
          </View>
          <View className="flex-row items-center mb-4">
            <View className="w-3 h-3 rounded-full bg-yellow-400 mr-2" />
            <Text className="text-white text-sm">Capaian Nutrisi</Text>
          </View>

          <TouchableOpacity className="bg-teal-600 rounded-lg py-2 px-4 flex-row items-center justify-center">
            <Eye size={16} color="white" className="mr-1" />
            <Text className="text-white text-sm font-medium">Lihat Detail</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default ProgressCard;
