import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';

export default function ContactScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSendFeedback = () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      Alert.alert('Lỗi', 'Vui lòng điền đầy đủ Họ tên, Email và Nội dung ý kiến!');
      return;
    }
    
    Alert.alert('Cảm ơn bạn!', 'Ý kiến đóng góp của bạn đã được gửi đến ban quản trị. Chúng tôi sẽ phản hồi sớm nhất qua email.', [
      { text: 'Về trang trước', onPress: () => navigation.goBack() }
    ]);
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>📞 Thông Tin & Liên Hệ</Text>
        
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>📧 Email hỗ trợ: support@bookreading.com</Text>
          <Text style={styles.infoText}>☎️ Hotline: 1900 66775508</Text>
          <Text style={styles.infoText}>🏢 Địa chỉ: Tòa nhà Innovation, Hà Nội</Text>
        </View>

        <Text style={styles.formTitle}>💡 Form Gửi Ý Kiến & Góp Ý:</Text>
        <View style={styles.formCard}>
          <Text style={styles.label}>Họ và tên của bạn</Text>
          <TextInput style={styles.input} placeholder="Nhập họ và tên" value={name} onChangeText={setName} />

          <Text style={styles.label}>Email liên hệ</Text>
          <TextInput style={styles.input} placeholder="name@example.com" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />

          <Text style={styles.label}>Tiêu đề</Text>
          <TextInput style={styles.input} placeholder="Vấn đề gặp phải / Góp ý tính năng" value={subject} onChangeText={setSubject} />

          <Text style={styles.label}>Nội dung chi tiết</Text>
          <TextInput style={[styles.input, { minHeight: 90, textAlignVertical: 'top' }]} placeholder="Hãy chia sẻ ý kiến của bạn với chúng tôi..." multiline numberOfLines={4} value={message} onChangeText={setMessage} />

          <TouchableOpacity style={styles.sendBtn} onPress={handleSendFeedback}>
            <Text style={styles.sendBtnText}>GỬI Ý KIẾN LIÊN HỆ</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8f9fa' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12, color: '#1a1a1a' },
  infoBox: { backgroundColor: '#e3f2fd', padding: 16, borderRadius: 10, marginBottom: 20, borderWidth: 1, borderColor: '#bbdefb' },
  infoText: { fontSize: 14, color: '#0d6efd', fontWeight: '500', marginVertical: 3 },
  formTitle: { fontSize: 18, fontWeight: 'bold', color: '#222', marginBottom: 10 },
  formCard: { backgroundColor: '#fff', padding: 16, borderRadius: 12, elevation: 2, borderWidth: 1, borderColor: '#eee', marginBottom: 30 },
  label: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 6 },
  input: { backgroundColor: '#f9f9f9', borderWidth: 1, borderColor: '#e0e0e0', borderRadius: 8, padding: 12, fontSize: 15, marginBottom: 14 },
  sendBtn: { backgroundColor: '#28a745', paddingVertical: 14, borderRadius: 8, alignItems: 'center', marginTop: 6 },
  sendBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});