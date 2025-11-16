import { useNavigation } from "@react-navigation/native";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ReceiptScreen({ route }: any) {
  const { receiptData } = route.params;
  const navigation: any = useNavigation();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.box}>
        <Text style={styles.storeName}>WarungQu</Text>
        <Text style={styles.address}>Jl. Mawar No. 123 - Bandung</Text>

        <Text style={styles.date}>{receiptData.date}</Text>

        <View style={styles.divider} />

        {receiptData.items.map((item: any) => (
          <View key={item.id} style={styles.row}>
            <Text style={styles.item}>
              {item.name} x{item.qty}
            </Text>
            <Text style={styles.price}>
              Rp {(item.qty * item.price).toLocaleString("id-ID")}
            </Text>
          </View>
        ))}

        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalPrice}>
            Rp {receiptData.total.toLocaleString("id-ID")}
          </Text>
        </View>

        <View style={{ marginTop: 25 }}>
          <Text style={styles.customer}>Pelanggan: {receiptData.customer}</Text>
        </View>

        <Text style={styles.thanks}>Terima kasih telah berbelanja!</Text>

        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.replace("Main")}
        >
          <Text style={styles.backText}>Kembali ke Dashboard</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#fafafa", padding: 15 },
  box: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20
  },

  storeName: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center"
  },
  address: {
    fontSize: 12,
    textAlign: "center",
    color: "#777",
    marginBottom: 5
  },
  date: { textAlign: "center", color: "#555", marginBottom: 10 },

  divider: {
    borderBottomWidth: 1,
    borderColor: "#ddd",
    marginVertical: 15
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8
  },
  item: { fontSize: 16 },
  price: { fontSize: 16, fontWeight: "600" },

  totalLabel: { fontSize: 18, fontWeight: "700" },
  totalPrice: { fontSize: 18, fontWeight: "700", color: "#FF7A00" },

  customer: { textAlign: "center", color: "#444", marginBottom: 20 },

  thanks: {
    textAlign: "center",
    fontSize: 16,
    marginVertical: 15,
    fontWeight: "600"
  },

  backBtn: {
    backgroundColor: "#FF7A00",
    padding: 14,
    borderRadius: 10,
    marginTop: 10
  },
  backText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700",
    fontSize: 16
  }
});
