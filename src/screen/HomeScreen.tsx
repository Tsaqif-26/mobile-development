import React from "react";
import { View, Button } from "react-native";
import ProductList from "../components/ProductList";
import { logout } from "../service/authService";

export default function HomeScreen({ navigation }: any) {
  const onLogout = async () => {
    await logout();
    navigation.replace("Login");
  };

  return (
    <View style={{ flex: 1 }}>
      <ProductList />
      <Button title="Logout" onPress={onLogout} />
    </View>
  );
}
