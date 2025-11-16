import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import React from "react";

import DashboardScreen from "../screens/DashboardScreen";
import LaporanHarian from "../screens/LaporanHarian";
import MenuListScreen from "../screens/MenuListScreen";
import Pengaturan from "../screens/Pengaturan";

const Tab = createBottomTabNavigator();

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string = "home";

          if (route.name === "Dashboard") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "MenuList") {
            iconName = focused ? "fast-food" : "fast-food-outline";
          } else if (route.name === "LaporanHarian") {
            iconName = focused ? "bar-chart" : "bar-chart-outline";
          } else if (route.name === "Pengaturan") {
            iconName = focused ? "settings" : "settings-outline";
          }

          return <Ionicons name={iconName as any} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#FF7A00",
        tabBarInactiveTintColor: "#999",
        tabBarStyle: {
          backgroundColor: "#fff",
          borderTopColor: "#eee",
          borderTopWidth: 1,
          paddingBottom: 5,
          paddingTop: 5,
        },
      })}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          title: "Dashboard",
        }}
      />
      <Tab.Screen
        name="MenuList"
        component={MenuListScreen}
        options={{
          title: "Menu",
        }}
      />
      <Tab.Screen
        name="LaporanHarian"
        component={LaporanHarian}
        options={{
          title: "Laporan",
        }}
      />
      <Tab.Screen
        name="Pengaturan"
        component={Pengaturan}
        options={{
          title: "Pengaturan",
        }}
      />
    </Tab.Navigator>
  );
}
