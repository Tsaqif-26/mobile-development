import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { View, Text } from 'react-native';

export default function ProfileScreen() {

  const navigation = useNavigation()
  const drawerState = navigation.getParent()?.getParent()?.getState();
  const mainTabsRoute = drawerState?.routes?.find((r) => r.name === 'MainTabs');
  const userIdFromDrawer = mainTabsRoute?.params?.userId;

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20 }}>Profil Pengguna</Text>
      <Text>UserId: {userIdFromDrawer ?? 'Tidak ditemukan'}</Text>
    </View>
  )
}
