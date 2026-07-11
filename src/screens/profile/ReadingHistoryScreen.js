import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
export default function ReadingHistoryScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🕒 Lịch Sử Đọc Sách</Text>
      <Text style={styles.desc}>Chưa có lịch sử đọc nào gần đây.</Text>
    </View>
  );
}
const styles = StyleSheet.create({ container: { flex: 1, padding: 20, alignItems: 'center', justifyContent: 'center' }, title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 }, desc: { color: '#666', fontSize: 16 } });