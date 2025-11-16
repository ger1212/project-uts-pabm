import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import DashboardScreen from "../screens/DashboardScreen";
import MenuListScreen from "../screens/MenuListScreen";
import LaporanHarian from "../screens/LaporanHarian";
import Pengaturan from "../screens/Pengaturan";

const Tab = createBottomTabNavigator();

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: "#FF7A00",
        tabBarInactiveTintColor: "#999",
        tabBarStyle: {
          backgroundColor: "#fff",
          borderTopWidth: 0.5,
          borderTopColor: "#ddd",
          paddingBottom: 5,
          height: 60,
        },
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "home";

          if (route.name === "Dashboard") iconName = "home";
          else if (route.name === "Menu") iconName = "fast-food";
          else if (route.name === "Laporan") iconName = "document-text";
          else if (route.name === "Pengaturan") iconName = "settings";

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Menu" component={MenuListScreen} />
      <Tab.Screen name="Laporan" component={LaporanHarian} />
      <Tab.Screen name="Pengaturan" component={Pengaturan} />
    </Tab.Navigator>
  );
}
