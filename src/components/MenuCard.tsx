import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function MenuCard({ item, onPress }: any) {
  // ✅ Definisikan metode pembayaran (tidak dari API)
  const paymentMethods = [
    {
      name: "GoPay",
      icon: require("../../assets/payment/gopay.png"),
    },
    {
      name: "Dana",
      icon: require("../../assets/payment/dana.png"),
    },
    {
      name: "OVO",
      icon: require("../../assets/payment/ovo.png"),
    },
    {
      name: "QRIS",
      icon: require("../../assets/payment/QRIS.png"),
    },
  ];

  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>Rp {item.price.toLocaleString("id-ID")}</Text>
        <Text style={styles.desc}>{item.description}</Text>

        {/* 🔹 Tambahkan Metode Pembayaran */}
        <View style={styles.paymentContainer}>
          {paymentMethods.map((method, index) => (
            <View key={index} style={styles.paymentItem}>
              <Image source={method.icon} style={styles.paymentIcon} />
              <Text style={styles.paymentText}>{method.name}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => onPress(item)}
        >
          <Text style={styles.buttonText}>Tambah</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "[;#852424ff",
    borderRadius: 10,
    flexDirection: "row",
    padding: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 10,
  },
  info: {
    flex: 1,
    justifyContent: "center",
  },
  name: {
    fontWeight: "700",
    fontSize: 16,
  },
  price: {
    color: "#FF7A00",
    fontWeight: "600",
  },
  desc: {
    fontSize: 12,
    color: "#666",
    marginBottom: 6,
  },
  // 🔹 Gaya Metode Pembayaran
  paymentContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 6,
  },
  paymentItem: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 10,
    marginTop: 4,
  },
  paymentIcon: {
    width: 18,
    height: 18,
    marginRight: 4,
  },
  paymentText: {
    fontSize: 11,
    color: "#444",
  },
  button: {
    backgroundColor: "#FF7A00",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 12,
  },
});
