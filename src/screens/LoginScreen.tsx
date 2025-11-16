import React, { useState } from "react";
import {
    Alert,
    Image,
    KeyboardAvoidingView,
    StyleSheet,
    Text,
    View
} from "react-native";

import { localLogin } from "../api/localAuth";
import Button from "../components/Button";
import Input from "../components/Input";
import { useAuth } from "../context/AuthContext";

export default function LoginScreen() {
  const { loginAction } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const user: any = await localLogin(username, password);
      loginAction(user); // pindah ke dashboard
    } catch (err) {
      Alert.alert("Login Gagal", String(err));
    }
  };

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.container}>
      <View style={styles.box}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/1046/1046857.png"
          }}
          style={styles.logo}
        />

        <Text style={styles.title}>Selamat Datang</Text>
        <Text style={styles.subtitle}>
          Silakan masuk untuk melanjutkan ke sistem kasir
        </Text>

        <Input
          placeholder="Username"
          value={username}
          onChangeText={setUsername}
        />

        <Input
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Button title="Masuk" onPress={handleLogin} />

        <View style={styles.demo}>
          <Text style={styles.demoTitle}>Demo Login:</Text>
          <Text>Admin → admin / admin</Text>
          <Text>Kasir → kasir / kasir</Text>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  box: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 15,
    elevation: 4
  },
  logo: {
    width: 90,
    height: 90,
    alignSelf: "center",
    marginBottom: 15
  },
  title: {
    fontSize: 24,
    textAlign: "center",
    fontWeight: "bold"
  },
  subtitle: {
    textAlign: "center",
    color: "#666",
    marginBottom: 25
  },
  demo: {
    backgroundColor: "#eee",
    padding: 12,
    borderRadius: 10,
    marginTop: 20
  },
  demoTitle: {
    fontWeight: "bold",
    marginBottom: 5
  }
});
