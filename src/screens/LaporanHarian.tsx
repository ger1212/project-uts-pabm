import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function LaporanHarianScreen() {
  const [date] = useState(new Date());
  const [transactions, setTransactions] = useState([
    { id: 1, name: "Nasi Goreng", qty: 2, total: 36000, time: "09:30" },
    { id: 2, name: "Es Teh Manis", qty: 3, total: 15000, time: "10:15" },
    { id: 3, name: "Ayam Geprek", qty: 1, total: 18000, time: "11:05" },
  ]);

  const totalPendapatan = transactions.reduce(
    (acc, curr) => acc + curr.total,
    0
  );

  const renderHeader = () => (
    <>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>📊 Laporan Harian</Text>
        <Text style={styles.date}>
          {date.toLocaleDateString("id-ID", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </Text>
      </View>

      {/* Ringkasan Card */}
      <View style={styles.summaryBox}>
        <View style={styles.card}>
          <Ionicons name="cash-outline" size={26} color="#FF7A00" />
          <View>
            <Text style={styles.cardTitle}>Pendapatan Hari Ini</Text>
            <Text style={styles.cardValue}>
              Rp {totalPendapatan.toLocaleString("id-ID")}
            </Text>
          </View>
        </View>

        <View style={styles.card}>
          <Ionicons name="receipt-outline" size={26} color="#FF7A00" />
          <View>
            <Text style={styles.cardTitle}>Total Transaksi</Text>
            <Text style={styles.cardValue}>{transactions.length} Transaksi</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Ionicons name="fast-food-outline" size={26} color="#FF7A00" />
          <View>
            <Text style={styles.cardTitle}>Menu Terlaris</Text>
            <Text style={styles.cardValue}>Nasi Goreng 🍚</Text>
          </View>
        </View>
      </View>

      {/* Daftar Transaksi */}
      <Text style={styles.sectionTitle}>🧾 Detail Transaksi Hari Ini</Text>
    </>
  );

  const renderFooter = () => (
    <View style={styles.footer}>
      <TouchableOpacity style={styles.exportBtn}>
        <Ionicons name="print-outline" size={20} color="#fff" />
        <Text style={styles.exportText}>Cetak / Ekspor PDF</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <FlatList
      data={transactions}
      keyExtractor={(item) => item.id.toString()}
      ListHeaderComponent={renderHeader}
      ListFooterComponent={renderFooter}
      renderItem={({ item }) => (
        <View style={styles.transactionCard}>
          <View>
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemTime}>{item.time}</Text>
          </View>
          <View style={{ alignItems: "flex-end" }}>
            <Text style={styles.itemQty}>x{item.qty}</Text>
            <Text style={styles.itemTotal}>
              Rp {item.total.toLocaleString("id-ID")}
            </Text>
          </View>
        </View>
      )}
      contentContainerStyle={styles.container}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fafafa",
    padding: 16,
  },
  footer: {
    padding: 16,
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FF7A00",
  },
  date: {
    fontSize: 14,
    color: "#666",
  },
  summaryBox: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 2,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 14,
    color: "#555",
    marginLeft: 10,
  },
  cardValue: {
    fontSize: 16,
    fontWeight: "700",
    marginLeft: 10,
    color: "#222",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FF7A00",
    marginBottom: 10,
  },
  transactionCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    marginHorizontal: 16,
    elevation: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "600",
  },
  itemTime: {
    fontSize: 12,
    color: "#777",
  },
  itemQty: {
    fontSize: 14,
    color: "#555",
  },
  itemTotal: {
    fontSize: 16,
    fontWeight: "700",
    color: "#333",
  },
  exportBtn: {
    backgroundColor: "#FF7A00",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 12,
    borderRadius: 10,
    marginHorizontal: 16,
    marginTop: 20,
  },
  exportText: {
    color: "#fff",
    marginLeft: 6,
    fontWeight: "700",
  },
});
