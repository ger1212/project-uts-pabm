import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Image,
} from "react-native";

import { getMenuAPI } from "../api/endpoints";
import MenuCard from "../components/MenuCard";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function MenuListScreen({ navigation }: any) {
  const { user, logoutAction } = useAuth();
  const { cart, addToCart, increaseQty, decreaseQty, removeFromCart } = useCart();

  const [menuData, setMenuData] = useState<any[]>([]);
  const [filteredMenu, setFilteredMenu] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [loading, setLoading] = useState(true);

  const categories = ["Semua", "Makanan", "Minuman", "Lauk", "Lainnya"];

  // 🔹 Ambil data dari MockAPI
  const loadMenu = async () => {
    try {
      const res = await getMenuAPI();
      if (Array.isArray(res.data)) {
        setMenuData(res.data);
        setFilteredMenu(res.data);
      } else {
        console.warn("Data API tidak sesuai format array:", res.data);
        setMenuData([]);
      }
    } catch (error) {
      console.log("Gagal memuat data menu:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMenu();
  }, []);

  // 🔹 Filter kategori dan pencarian
  useEffect(() => {
    let result = menuData;

    if (category !== "Semua") {
      result = result.filter((item: any) => item.category === category);
    }

    if (search.trim() !== "") {
      result = result.filter((item: any) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFilteredMenu(result);
  }, [search, category, menuData]);

  // ✅ Fungsi tambah ke keranjang (pastikan format benar)
  const handleAddToCart = (item: any) => {
    addToCart({
      id: Number(item.id),
      name: item.name,
      price: Number(item.price),
      image: item.image,
      stock: item.stock,
      category: item.category,
      description: item.description,
    });
  };

  // 🔹 Loading
  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#FF7A00" />
        <Text style={{ marginTop: 10 }}>Memuat data menu...</Text>
      </View>
    );
  }

  // 🔹 Jika data kosong
  if (!loading && filteredMenu.length === 0) {
    return (
      <View style={styles.loading}>
        <Text>⚠️ Tidak ada data menu ditemukan.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.logo}>WarungQu</Text>

        <View style={styles.rightHeader}>
          <Text style={styles.cashier}>Kasir: {user?.username}</Text>
          <TouchableOpacity style={styles.logoutBtn} onPress={logoutAction}>
            <Text style={styles.logoutText}>Keluar</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* LOGO TENGAH */}
      <View style={styles.centerLogoBox}>
        <Image
          source={{
            uri: "https://i.pinimg.com/736x/3a/de/51/3ade51ddb77bbd8cfaad9c16b63ffed0.jpg",
          }}
          style={styles.centerLogo}
        />
        <Text style={styles.welcomeText}>Selamat Datang di WarungQu </Text>
      </View>

      {/* TAB */}
      <View style={styles.tabContainer}>
        <View style={styles.activeTab}>
          <Text style={styles.activeTabText}>Kasir</Text>
        </View>
      </View>

      {/* MENU BOX */}
      <View style={styles.box}>
        <Text style={styles.sectionTitle}>Pilih Menu</Text>

        {/* Search */}
        <View style={styles.searchBox}>
          <TextInput
            placeholder="Cari menu..."
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
          />
        </View>

        {/* Category */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
        >
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={cat === category ? styles.catActive : styles.cat}
              onPress={() => setCategory(cat)}
            >
              <Text
                style={
                  cat === category ? styles.catActiveText : styles.catText
                }
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Menu List */}
        <View style={{ marginTop: 10 }}>
          {filteredMenu.map((item: any) =>
            item ? (
              <MenuCard key={item.id} item={item} onPress={handleAddToCart} />
            ) : null
          )}
        </View>
      </View>

      {/* CART BOX */}
      <View style={styles.cartBox}>
        <Text style={styles.sectionTitle}>Keranjang</Text>

        {cart.length === 0 ? (
            <Text style={{ color: "#666" }}>Belum ada pesanan.</Text>
          ) : (
            cart.map((item: any, index: number) => (
              <View key={index} style={styles.cartItem}>
                <Text style={{ flex: 1 }}>{item.name}</Text>

                {/* Tombol - */}
                <TouchableOpacity
                  onPress={() => decreaseQty(item.id)}
                  style={styles.qtyBtn}
                >
                  <Text style={styles.qtyText}>–</Text>
                </TouchableOpacity>

                <Text>{item.qty}</Text>

                {/* Tombol + */}
                <TouchableOpacity
                  onPress={() => increaseQty(item.id)}
                  style={styles.qtyBtn}
                >
                  <Text style={styles.qtyText}>+</Text>
                </TouchableOpacity>

                <Text>
                  Rp {(item.price * item.qty).toLocaleString("id-ID")}
                </Text>

                {/* Tombol hapus */}
                <TouchableOpacity
                  onPress={() => removeFromCart(item.id)}
                  style={styles.deleteBtn}
                >
                  <Text style={{ color: "red" }}>🗑️</Text>
                </TouchableOpacity>
              </View>
            ))
          )}

        {cart.length > 0 && (
          <TouchableOpacity
            style={styles.checkoutBtn}
            onPress={() => navigation.navigate("Checkout")}
          >
            <Text style={styles.checkoutText}>Lanjut ke Checkout</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#fafafa", padding: 15 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  logo: { fontSize: 20, fontWeight: "700" },
  rightHeader: { flexDirection: "row", alignItems: "center" },
  cashier: { marginRight: 12, color: "#333" },
  logoutBtn: { backgroundColor: "#444", padding: 8, borderRadius: 8 },
  logoutText: { color: "#fff" },

  centerLogoBox: { alignItems: "center", marginBottom: 20 },
  centerLogo: { width: 100, height: 100, marginBottom: 8 },
  welcomeText: { fontSize: 16, fontWeight: "600", color: "#FF7A00" },

  tabContainer: { flexDirection: "row", marginBottom: 10 },
  activeTab: { padding: 8, backgroundColor: "#FF7A00", borderRadius: 8 },
  activeTabText: { color: "#fff", fontWeight: "700" },

  box: { backgroundColor: "#fff", padding: 15, borderRadius: 12 },
  sectionTitle: { fontSize: 18, fontWeight: "700", marginBottom: 10 },

  searchBox: { marginBottom: 12 },
  searchInput: { backgroundColor: "#f0f0f0", padding: 10, borderRadius: 8 },

  categoryScroll: { marginBottom: 12 },
  cat: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "#eee",
    borderRadius: 20,
    marginRight: 8,
  },
  catActive: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "#FF7A00",
    borderRadius: 20,
    marginRight: 8,
  },
  catText: { color: "#333" },
  catActiveText: { color: "#fff", fontWeight: "700" },

  cartBox: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginTop: 15,
  },
    qtyBtn: {
    backgroundColor: "#eee",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginHorizontal: 4,
  },
  qtyText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  deleteBtn: {
    marginLeft: 8,
  },

  cartItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 6,
  },
  checkoutBtn: {
    marginTop: 10,
    backgroundColor: "#FF7A00",
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  checkoutText: { color: "#fff", fontWeight: "700" },
  loading: { flex: 1, justifyContent: "center", alignItems: "center" },
});
