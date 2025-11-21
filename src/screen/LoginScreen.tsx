import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, ActivityIndicator, Alert } from "react-native";
import { saveToken } from "../service/authService";

type Props = { onLoginSuccess?: () => void };

export default function LoginScreen({ onLoginSuccess }: Props) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const onLogin = async () => {
    if (!username || !password) return;
    setLoading(true);
    try {
      const token = "token123"; 
      const expiry = Date.now() + 60 * 60 * 1000; 
      await saveToken(token, expiry);
      console.log("Token disimpan, expiry:", expiry);
      onLoginSuccess?.(); 
    } catch (error: any) {
      Alert.alert("Login gagal", String(error?.message ?? error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <TextInput style={styles.input} placeholder="Username" value={username} onChangeText={setUsername} autoCapitalize="none" />
      <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
      {loading ? <ActivityIndicator size="large" /> : <Button title="Masuk" onPress={onLogin} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 16, backgroundColor: "#f5f5f5" },
  title: { fontSize: 24, fontWeight: "bold", textAlign: "center", marginBottom: 24 },
  input: { height: 40, borderColor: "gray", borderWidth: 1, borderRadius: 5, marginBottom: 12, paddingHorizontal: 8, backgroundColor: "white" },
});
