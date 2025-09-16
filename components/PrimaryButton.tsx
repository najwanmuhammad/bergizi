import { Text, TouchableOpacity, View, DimensionValue } from "react-native";
import React from "react";
import { LucideIcon } from "lucide-react-native";

type PrimaryButtonProps = {
  text: string;
  onPress: () => void;
  leftIcon?: LucideIcon;
  rightIcon?: LucideIcon;
  width?: DimensionValue;
  height?: DimensionValue;
};

export default function PrimaryButton({
  text,
  onPress,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  width = "100%",
  height = 48,
}: PrimaryButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={{
        backgroundColor: "#0097A7",
        borderRadius: 12,
        width,
        height,
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row",
      }}
    >
      {LeftIcon && (
        <View style={{ marginRight: 8 }}>
          <LeftIcon color="white" size={20} />
        </View>
      )}

      <Text style={{ color: "white", fontSize: 16, fontWeight: "600" }}>
        {text}
      </Text>

      {RightIcon && (
        <View style={{ marginLeft: 8 }}>
          <RightIcon color="white" size={20} />
        </View>
      )}
    </TouchableOpacity>
  );
}
