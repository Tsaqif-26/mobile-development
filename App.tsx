import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import DrawerNavigator from "./src/navigation/DrawerNavigator";
import LoginScreen from "./src/screen/LoginScreen";
import { checkTokenExpiry } from "./src/service/authService";
import LinkingConfig from "./src/navigation/LinkingConfig";

const Stack = createNativeStackNavigator();

export default function App() {
  const [loading, setLoading] = useState(true);
  const [tokenValid, setTokenValid] = useState(false);

  const checkToken = async () => {
    setLoading(true);
    try {
      const valid = await checkTokenExpiry();
      console.log("Token valid?", valid);
      setTokenValid(valid);
    } catch (e) {
      Alert.alert("Startup error", String(e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkToken();
  }, []);

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <NavigationContainer linking={LinkingConfig}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {tokenValid ? (
          <Stack.Screen name="MainApp" component={DrawerNavigator} />
        ) : (
          <Stack.Screen name="Login">
            {props => (
              <LoginScreen {...props} onLoginSuccess={() => checkToken()} />
            )}
          </Stack.Screen>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
