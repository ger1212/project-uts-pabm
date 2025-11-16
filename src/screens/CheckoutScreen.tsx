import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";

import { useCart } from "../context/CartContext";
import { useNavigation } from "@react-navigation/native";

export default function CheckoutScreen({ route }: any) {
  const navigation: any = useNavigation();
  const cartContext = useCart();
  const cart = cartContext?.cart ?? [];
  const clearCart = cartContext?.clearCart ?? (() => {});

  const customerName = route.params?.customerName || "-";

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const handlePayment = () => {
    const receiptData = {
      items: cart,
      total: totalPrice,
      customer: customerName,
      date: new Date().toLocaleString("id-ID")
    };

    clearCart();
    navigation.replace("Receipt", { receiptData });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.box}>
        <Text style={styles.title}>Ringkasan Pesanan</Text>

        {cart.map((item) => (
          <View key={item.id} style={styles.row}>
            <Text style={styles.itemName}>
              {item.name} x{item.qty}
            </Text>
            <Text style={styles.itemPrice}>
              Rp {(item.price * item.qty).toLocaleString("id-ID")}
            </Text>
          </View>
        ))}

        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalPrice}>
            Rp {totalPrice.toLocaleString("id-ID")}
          </Text>
        </View>

        <Text style={styles.customerLabel}>Nama Pelanggan</Text>
        <Text style={styles.customerName}>{customerName}</Text>

        <TouchableOpacity style={styles.payBtn} onPress={handlePayment}>
          <Text style={styles.payText}>Selesaikan Pembayaran</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#fafafa", padding: 15 },
  box: { backgroundColor: "#fff", padding: 20, borderRadius: 12 },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 20 },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10
  },
  itemName: { fontSize: 16 },
  itemPrice: { fontWeight: "600" },

  divider: {
    borderBottomWidth: 1,
    borderColor: "#eee",
    marginVertical: 15
  },

  totalLabel: { fontSize: 18, fontWeight: "700" },
  totalPrice: { fontSize: 18, fontWeight: "700", color: "#FF7A00" },

  customerLabel: { marginTop: 20, color: "#777" },
  customerName: { fontSize: 16, marginBottom: 20 },

  payBtn: {
    backgroundColor: "#FF7A00",
    padding: 15,
    borderRadius: 10,
    marginTop: 20
  },
  payText: {
    color: "#fff",
    fontWeight: "700",
    textAlign: "center",
    fontSize: 16
  }
});
