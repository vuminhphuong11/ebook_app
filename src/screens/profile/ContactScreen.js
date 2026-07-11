import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
export default function ContactScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📞 Liên Hệ Hỗ Trợ</Text>
      <Text style={styles.desc}>Email: support@bookreading.com</Text>
      <Text style={styles.desc}>Hotline: 1900 66775508</Text>
    </View>
  );
}
const styles = StyleSheet.create({ container: { flex: 1, padding: 20, alignItems: 'center', justifyContent: 'center' }, title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 }, desc: { color: '#666', fontSize: 16, marginVertical: 4 } });