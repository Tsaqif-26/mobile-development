import React, { createContext, useContext, useEffect, useState } from 'react';
import NetInfo, { NetInfoState } from '@react-native-community/netinfo';
import { View, Text, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { checkTokenExpiry } from '../service/authService';

interface GlobalContextType {
  netState: NetInfoState | null;
  isAuthenticated: boolean;
  authLoading: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
}

export const GlobalContext = createContext<GlobalContextType>({
  netState: null,
  isAuthenticated: false,
  authLoading: true,
  login: async () => {},
  logout: async () => {},
});

export const useAuth = () => useContext(GlobalContext);

export default function GlobalProvider({ children }: { children: React.ReactNode }) {
  const [netState, setNetState] = useState<NetInfoState | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setNetState(state);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const valid = await checkTokenExpiry();
        setIsAuthenticated(valid);
      } catch (e) {
        console.error("Auth check failed", e);
        setIsAuthenticated(false);
      } finally {
        setAuthLoading(false);
      }
    };
    checkAuth();
  }, []);

  const login = async () => {
    setAuthLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      const token = "token123";
      const expiry = new Date().getTime() + 86400000; // 24 hours
      await AsyncStorage.setItem('@app:token', token);
      await AsyncStorage.setItem('@app:expiredAt', expiry.toString());
      setIsAuthenticated(true);
    } catch (e) {
      console.error("Login failed", e);
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = async () => {
    setAuthLoading(true);
    try {
      await AsyncStorage.removeItem('@app:token');
      await AsyncStorage.removeItem('@app:expiredAt');
      setIsAuthenticated(false);
    } catch (e) {
      console.error("Logout failed", e);
    } finally {
      setAuthLoading(false);
    }
  };

  if (authLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <GlobalContext.Provider value={{ netState, isAuthenticated, authLoading, login, logout }}>
      <View style={{ flex: 1 }}>
        {netState && !netState.isInternetReachable && (
          <View style={{ backgroundColor: 'tomato', padding: 8 }}>
            <Text style={{ color: 'white' }}>Koneksi terputus. Menggunakan mode offline.</Text>
          </View>
        )}
        {children}
      </View>
    </GlobalContext.Provider>
  );
}