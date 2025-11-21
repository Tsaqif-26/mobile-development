import React, { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { checkTokenExpiry } from "../service/authService";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const [checking, setChecking] = useState(true);
  const [valid, setValid] = useState(false);
  const navigation = useNavigation();

  useEffect(() => {
    const check = async () => {
      const ok = await checkTokenExpiry();
      if (!ok) {
        navigation.navigate("Login" as never);
      } else {
        setValid(true);
      }
      setChecking(false);
    };
    check();
  }, []);

  if (checking) return <View style={{ padding: 16 }}><ActivityIndicator /></View>;
  return <>{valid && children}</>;
}
