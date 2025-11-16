import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "../context/ThemeContext";

export default function Pengaturan() {
  const navigation = useNavigation<any>();
  const { theme, toggleTheme } = useTheme();

  const isDark = theme === "dark";

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? "#1c1c1e" : "#f9f9f9" },
      ]}
    >
      <Text
        style={[styles.title, { color: isDark ? "#fff" : "#333" }]}
      >
        Pengaturan
      </Text>

      <TouchableOpacity
        style={[
          styles.menuItem,
          { backgroundColor: isDark ? "#2c2c2e" : "#fff" },
        ]}
        onPress={() => navigation.navigate("UbahProfil")}
      >
        <Ionicons name="person-circle-outline" size={24} color="#007AFF" />
        <Text style={[styles.menuText, { color: isDark ? "#fff" : "#333" }]}>
          Ubah Profil
        </Text>
      </TouchableOpacity>

      {/* 🔹 Tombol Toggle Tema */}
      <TouchableOpacity
        style={[
          styles.menuItem,
          { backgroundColor: isDark ? "#2c2c2e" : "#fff" },
        ]}
        onPress={toggleTheme}
      >
        <Ionicons
          name={isDark ? "moon" : "sunny"}
          size={24}
          color={isDark ? "#FFD60A" : "#007AFF"}
        />
        <Text style={[styles.menuText, { color: isDark ? "#fff" : "#333" }]}>
          {isDark ? "Mode Gelap Aktif" : "Mode Terang Aktif"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.menuItem,
          { backgroundColor: isDark ? "#2c2c2e" : "#fff" },
        ]}
      >
        <Ionicons name="log-out-outline" size={24} color="#FF3B30" />
        <Text style={[styles.menuText, { color: "#FF3B30" }]}>Keluar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 80,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 30,
    textAlign: "center",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  menuText: {
    fontSize: 18,
    marginLeft: 10,
  },
});
