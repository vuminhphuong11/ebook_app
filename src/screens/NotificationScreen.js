import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function NotificationScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔔 Thông Báo Mới</Text>
      <View style={styles.notifCard}>
        <Text style={styles.notifTitle}>✨ Sách mới ra mắt!</Text>
        <Text style={styles.notifTime}>Vừa xong</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  notifCard: { padding: 16, backgroundColor: '#f8f9fa', borderRadius: 8, borderLeftWidth: 4, borderLeftColor: '#FF9500' },
  notifTitle: { fontSize: 16, fontWeight: '600' },
  notifTime: { fontSize: 12, color: '#888', marginTop: 4 }
});