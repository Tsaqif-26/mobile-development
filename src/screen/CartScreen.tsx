import React, { useEffect } from "react";
import { View, Text } from "react-native";
import ProtectedRoute from "../components/ProtectedRoute";
import { Linking } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function CartScreen() {
  useEffect(() => {
    const sub = Linking.addEventListener("url", async ({ url }) => {
      if (url.startsWith("miniecom://add-to-cart/")) {
        const id = url.split("/").pop();
        if (id) {
          await AsyncStorage.mergeItem("@app:cart", JSON.stringify({ [id]: 1 }));
        }
      }
    });
    return () => sub.remove();
  }, []);

  return (
    <ProtectedRoute>
      <View>
        <Text>Cart Screen</Text>
      </View>
    </ProtectedRoute>
  );
}
