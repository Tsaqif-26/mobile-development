import axios from 'axios';
import * as Keychain from 'react-native-keychain';
import { Alert } from 'react-native';
import { logout } from './authService';

const apiClient = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
});

apiClient.interceptors.request.use(async (config) => {
  config.headers['X-Client-Platform'] = 'React-Native';
  const creds = await Keychain.getGenericPassword();
  if (creds?.password) {
    config.headers['Authorization'] = `Bearer ${creds.password}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const status = error.response?.status;
    if (status === 400) return Promise.reject(error);
    if (status === 401) {
      await logout();
      Alert.alert('Sesi berakhir', 'Silakan login kembali.');
    }
    return Promise.reject(error);
  }
);

export default apiClient;
