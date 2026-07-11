import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '../api';

export default function ProfileScreen({ navigation }) {
  const [userInfo, setUserInfo] = useState({ username: 'Khách', email: 'Chưa đăng nhập', role: 'READER' });

  useEffect(() => {
    // Mỗi khi vào màn hình Profile sẽ tự load thông tin user
    const unsubscribe = navigation.addListener('focus', () => {
      loadUserInfo();
    });
    return unsubscribe;
  }, [navigation]);

  const loadUserInfo = async () => {
    try {
      const userStr = await AsyncStorage.getItem('user_info');
      if (userStr) {
        setUserInfo(JSON.parse(userStr));
      }
    } catch (error) { console.log(error); }
  };

  const handleLogout = async () => {
    Alert.alert('Xác nhận', 'Bạn có chắc chắn muốn đăng xuất?', [
      { text: 'Hủy', style: 'cancel' },
      { 
        text: 'Đăng xuất', 
        style: 'destructive',
        onPress: async () => {
          try {
            const refreshToken = await AsyncStorage.getItem('refresh_token');
            if (refreshToken) {
              api.auth.logout(refreshToken).catch(() => {});
            }
          } finally {
            // Xóa sạch dữ liệu đăng nhập khỏi máy
            await AsyncStorage.multiRemove(['access_token', 'refresh_token', 'user_info']);
            navigation.replace('Login');
          }
        }
      }
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{(userInfo.username || 'M').charAt(0).toUpperCase()}</Text></View>
        <Text style={styles.name}>{userInfo.username}</Text>
        <Text style={styles.email}>{userInfo.email}</Text>
        <View style={styles.roleBadge}><Text style={styles.roleText}>{userInfo.role}</Text></View>
      </View>

      <View style={styles.menu}>
        <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('ReadingHistory')}>
          <Text style={styles.itemText}>🕒 Lịch sử đọc (Reading History)</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('Bookmark')}>
          <Text style={styles.itemText}>📑 Sách đã đánh dấu (Bookmark)</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('Contact')}>
          <Text style={styles.itemText}>📞 Gửi ý kiến & Liên hệ (Contact)</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.item, styles.logoutItem]} onPress={handleLogout}>
          <Text style={styles.logoutText}>🚪 Đăng xuất (Logout)</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f6f9' },
  header: { backgroundColor: '#fff', padding: 24, alignItems: 'center', borderBottomWidth: 1, borderColor: '#eee' },
  avatar: { width: 70, height: 70, borderRadius: 35, backgroundColor: '#007BFF', justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  avatarText: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  name: { fontSize: 20, fontWeight: 'bold', color: '#222' },
  email: { fontSize: 14, color: '#666', marginTop: 2 },
  roleBadge: { marginTop: 8, backgroundColor: '#e3f2fd', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  roleText: { color: '#0d6efd', fontSize: 12, fontWeight: 'bold' },
  menu: { marginTop: 20, backgroundColor: '#fff' },
  item: { paddingVertical: 16, paddingHorizontal: 20, borderBottomWidth: 1, borderColor: '#f0f0f0' },
  itemText: { fontSize: 16, color: '#333' },
  logoutItem: { marginTop: 20, borderBottomWidth: 0 },
  logoutText: { fontSize: 16, color: '#dc3545', fontWeight: 'bold' }
});