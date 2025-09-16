import { Tabs } from "expo-router";
import { FileText, Home, ScanLine, Target, User } from "lucide-react-native";
import { View } from "react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: "#fff",
        tabBarInactiveTintColor: "#d1d5db",
        tabBarStyle: {
          backgroundColor: "#0097A7",
          height: 70,
        },
      }}
    >
      {/* Beranda */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Beranda",
          tabBarIcon: ({ color, size }) => <Home size={size} color={color} />,
        }}
      />

      {/* Target */}
      <Tabs.Screen
        name="target"
        options={{
          title: "Target",
          tabBarIcon: ({ color, size }) => <Target size={size} color={color} />,
        }}
      />

      {/* Scan (tengah, tombol custom) */}
      <Tabs.Screen
        name="scan"
        options={{
          title: "",
          tabBarIcon: () => (
            <View className="bg-[#006064] p-3 rounded-full -mt-8 shadow-lg">
              <ScanLine size={28} color="white" />
            </View>
          ),
        }}
      />

      {/* Riwayat */}
      <Tabs.Screen
        name="history"
        options={{
          title: "Riwayat",
          tabBarIcon: ({ color, size }) => (
            <FileText size={size} color={color} />
          ),
        }}
      />

      {/* Akun */}
      <Tabs.Screen
        name="account"
        options={{
          title: "Akun",
          tabBarIcon: ({ color, size }) => <User size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}
