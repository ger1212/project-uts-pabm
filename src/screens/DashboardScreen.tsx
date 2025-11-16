import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useAuth } from "../context/AuthContext";

type RootStackParamList = {
  Login: undefined;
  Dashboard: undefined;
  MenuList: undefined;
  LaporanHarian: undefined;
  Pengaturan: undefined;
  Checkout: undefined;
  Receipt: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function DashboardScreen() {
  const { user, logoutAction } = useAuth();
  const navigation = useNavigation<NavigationProp>();

  // guard in case AuthContext updates are delayed to avoid crash from accessing user.username
  if (!user) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#FF7A00" />
        <Text style={styles.loaderText}>Memuat...</Text>
      </View>
    );
  }

  const today = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <LinearGradient
      colors={["#FFB75E", "#ED8F03", "#FFFFFF"]}
      style={styles.gradient}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Dashboard</Text>
          <Text style={styles.headerDate}>{today}</Text>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <Image
            source={require("../../assets/payment/My Partner.jpeg")}
            style={styles.avatar}
          />
          <Text style={styles.name}>Halo, {user?.username ?? "Pengguna"}</Text>
          <Text style={styles.subText}>Semangat produktif hari ini! ☀️</Text>
        </View>

  {/* https://cdn-icons-png.flaticon.com/512/3135/3135715.png */}
        {/* Statistik */}
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>8</Text>
            <Text style={styles.statLabel}>Tugas Hari Ini</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>15</Text>
            <Text style={styles.statLabel}>Menu Aktif</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>5</Text>
            <Text style={styles.statLabel}>Selesai</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: "#FF7A00" }]}
            onPress={() => navigation.navigate("MenuList")}
          >
            <Text style={styles.actionText}>📋 Lihat Menu</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: "#00B894" }]}
            onPress={() => navigation.navigate("LaporanHarian")}
          >
            <Text style={styles.actionText}>🧾 Laporan Harian</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: "#0984E3" }]}
            onPress={() => navigation.navigate("Pengaturan")}
          >
            <Text style={styles.actionText}>⚙️ Pengaturan</Text>
          </TouchableOpacity>
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn} onPress={logoutAction}>
          <Text style={styles.logoutText}>🚪 Keluar</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  header: {
    marginBottom: 25,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
  },
  headerDate: {
    fontSize: 14,
    color: "#555",
  },
  profileCard: {
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 25,
    alignItems: "center",
    padding: 25,
    marginBottom: 25,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
  },
  subText: {
    fontSize: 15,
    color: "#666",
    marginTop: 5,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },
  statBox: {
    backgroundColor: "rgba(255,255,255,0.95)",
    borderRadius: 15,
    width: "31%",
    alignItems: "center",
    paddingVertical: 15,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FF7A00",
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    marginTop: 5,
  },
  actions: {
    marginBottom: 25,
  },
  actionButton: {
    paddingVertical: 15,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  actionText: {
    color: "#FFF",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "bold",
  },
  logoutBtn: {
    backgroundColor: "#E84118",
    paddingVertical: 14,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  logoutText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  loaderText: {
    marginTop: 10,
    fontSize: 16,
    color: "#FF7A00",
    fontWeight: "600",
  },
});
