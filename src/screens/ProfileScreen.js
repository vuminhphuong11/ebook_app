import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function ProfileScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}><Text style={styles.avatarText}>M</Text></View>
        <Text style={styles.name}>Minh Phương</Text>
      </View>

      <View style={styles.menu}>
        <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('ReadingHistory')}>
          <Text style={styles.itemText}>🕒 Lịch sử đọc (Reading History)</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('Bookmark')}>
          <Text style={styles.itemText}>📑 Sách đã đánh dấu (Bookmark)</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('Contact')}>
          <Text style={styles.itemText}>📞 Liên hệ hỗ trợ (Contact)</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.item, styles.logoutItem]} onPress={() => navigation.replace('Login')}>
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
  name: { fontSize: 20, fontWeight: 'bold' },
  menu: { marginTop: 20, backgroundColor: '#fff' },
  item: { paddingVertical: 16, paddingHorizontal: 20, borderBottomWidth: 1, borderColor: '#f0f0f0' },
  itemText: { fontSize: 16, color: '#333' },
  logoutItem: { marginTop: 20, borderBottomWidth: 0 },
  logoutText: { fontSize: 16, color: '#dc3545', fontWeight: 'bold' }
});