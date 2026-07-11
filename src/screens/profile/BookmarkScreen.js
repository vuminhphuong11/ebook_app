import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
export default function BookmarkScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📑 Danh Sách Bookmark</Text>
      <Text style={styles.desc}>Bạn chưa đánh dấu trang sách nào.</Text>
    </View>
  );
}
const styles = StyleSheet.create({ container: { flex: 1, padding: 20, alignItems: 'center', justifyContent: 'center' }, title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 }, desc: { color: '#666', fontSize: 16 } });