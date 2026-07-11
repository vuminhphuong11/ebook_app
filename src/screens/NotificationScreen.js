import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native';
import { apiClient } from '../api/client';

export default function NotificationScreen() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const res = await apiClient('/notifications');
      if (res && res.data) {
        setNotifications(res.data);
      }
    } catch (error) {
      console.log('Lỗi thông báo:', error.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleReadAll = async () => {
    try {
      await apiClient('/notifications/read-all', { method: 'PATCH' });
      fetchNotifications();
    } catch (error) { console.log(error); }
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>🔔 Thông Báo Mới</Text>
        {notifications.length > 0 && (
          <TouchableOpacity onPress={handleReadAll}>
            <Text style={styles.readAllText}>Đã đọc tất cả</Text>
          </TouchableOpacity>
        )}
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#007BFF" style={{ marginTop: 40 }} />
      ) : (
        <ScrollView 
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchNotifications(); }} />}
        >
          {notifications.length === 0 ? (
            <Text style={{ textAlign: 'center', color: '#888', marginTop: 30 }}>Bạn hiện không có thông báo nào.</Text>
          ) : (
            notifications.map((item) => (
              <View key={item.id} style={[styles.notifCard, item.isRead && { opacity: 0.6, borderLeftColor: '#ccc' }]}>
                <Text style={styles.notifTitle}>{item.title || "Thông báo từ hệ thống"}</Text>
                <Text style={styles.notifMsg}>{item.message}</Text>
                <Text style={styles.notifTime}>{new Date(item.createdAt).toLocaleDateString('vi-VN')}</Text>
              </View>
            ))
          )}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8f9fa' },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#1a1a1a' },
  readAllText: { color: '#007BFF', fontSize: 14, fontWeight: '600' },
  notifCard: { padding: 16, backgroundColor: '#fff', borderRadius: 8, borderLeftWidth: 4, borderLeftColor: '#FF9500', marginBottom: 10, elevation: 1 },
  notifTitle: { fontSize: 16, fontWeight: 'bold', color: '#222' },
  notifMsg: { fontSize: 14, color: '#555', marginTop: 4 },
  notifTime: { fontSize: 12, color: '#888', marginTop: 6 }
});