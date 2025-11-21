import * as Keychain from "react-native-keychain";
import AsyncStorage from "@react-native-async-storage/async-storage";

export async function saveToken(token: string, expiry: number) {
  await Keychain.setGenericPassword("user", token);
  await AsyncStorage.setItem("@app:expiredAt", String(expiry));
}

export async function getToken(): Promise<string | null> {
  const creds = await Keychain.getGenericPassword();
  return creds ? creds.password : null;
}

export async function checkTokenExpiry(): Promise<boolean> {
  const expiryRaw = await AsyncStorage.getItem("@app:expiredAt");
  const token = await getToken();
  if (!token || !expiryRaw) return false;
  const expired = Date.now() > Number(expiryRaw);
  if (expired) {
    await Keychain.resetGenericPassword();
    return false;
  }
  return true;
}

export async function logout() {
  await Keychain.resetGenericPassword();
  await AsyncStorage.multiRemove([
    "@app:expiredAt",
    "@app:wishlist",
    "@app:wishlistMeta",
    "@app:cart",
  ]);
}
