import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

// Đọc chuẩn theo api-docs.md: Android Emulator dùng 10.0.2.2, iOS dùng localhost, máy thật thay bằng IP LAN
export const BASE_URL = Platform.OS === 'android' ? 'http://10.0.2.2:3000/api' : 'http://localhost:3000/api';

/**
 * Hàm hỗ trợ gọi API chung (Fetch Wrapper)
 * Tự động chèn Authorization: Bearer <token> nếu có token trong máy
 */
export async function apiClient(endpoint, { method = 'GET', body, headers = {} } = {}) {
  const token = await AsyncStorage.getItem('access_token');
  
  const config = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
      // Xử lý lỗi chuẩn theo format của backend: { success: false, message: "..." }
      throw new Error(data.message || 'Có lỗi xảy ra từ máy chủ');
    }

    return data;
  } catch (error) {
    console.error(`[API Error] ${method} ${endpoint}:`, error.message);
    throw error;
  }
}