import React, { useState } from 'react';
import { 
  View, Text, StyleSheet, TextInput, TouchableOpacity, 
  Alert, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator 
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '../api';

export default function RegisterScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!username.trim() || !email.trim() || !password || !confirmPassword) {
      Alert.alert('Lỗi', 'Vui lòng điền đầy đủ tất cả các trường!');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Lỗi', 'Mật khẩu phải có ít nhất 6 ký tự!');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Lỗi', 'Mật khẩu xác nhận không khớp!');
      return;
    }

    try {
      setLoading(true);
      // Gọi API đăng ký theo chuẩn tài liệu: { email, username, password }
      const res = await api.auth.register(email.trim(), username.trim(), password);
      
      if (res && res.data) {
        await AsyncStorage.setItem('access_token', res.data.accessToken);
        await AsyncStorage.setItem('refresh_token', res.data.refreshToken);
        await AsyncStorage.setItem('user_info', JSON.stringify(res.data.user));

        Alert.alert('Thành công', 'Tạo tài khoản thành công! Chào mừng bạn đến với ứng dụng.');
        navigation.replace('MainTabs');
      }
    } catch (error) {
      Alert.alert('Đăng ký thất bại', error.message || 'Email hoặc tên đăng nhập có thể đã tồn tại!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Tạo Tài Khoản</Text>
          <Text style={styles.subtitle}>Đăng ký để trải nghiệm hàng ngàn cuốn sách</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Tên đăng nhập (Username)</Text>
          <TextInput 
            style={styles.input}
            placeholder="reader_minhphuong"
            placeholderTextColor="#999"
            autoCapitalize="none"
            value={username}
            onChangeText={setUsername}
          />

          <Text style={styles.label}>Email</Text>
          <TextInput 
            style={styles.input}
            placeholder="name@example.com"
            placeholderTextColor="#999"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />

          <Text style={styles.label}>Mật khẩu</Text>
          <TextInput 
            style={styles.input}
            placeholder="Ít nhất 6 ký tự (vd: Pass@1234)"
            placeholderTextColor="#999"
            secureTextEntry={true}
            value={password}
            onChangeText={setPassword}
          />

          <Text style={styles.label}>Xác nhận mật khẩu</Text>
          <TextInput 
            style={styles.input}
            placeholder="Nhập lại mật khẩu ở trên"
            placeholderTextColor="#999"
            secureTextEntry={true}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />

          <TouchableOpacity 
            style={[styles.registerBtn, loading && { backgroundColor: '#80bdff' }]} 
            onPress={handleRegister}
            disabled={loading}
          >
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.registerBtnText}>ĐĂNG KÝ</Text>}
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Bạn đã có tài khoản? </Text>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.loginLink}>Đăng nhập</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scrollContainer: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  header: { alignItems: 'center', marginBottom: 28 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1a1a1a' },
  subtitle: { fontSize: 15, color: '#666', marginTop: 6 },
  form: { marginBottom: 24 },
  label: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 6 },
  input: { height: 50, borderWidth: 1, borderColor: '#e0e0e0', borderRadius: 10, paddingHorizontal: 16, fontSize: 16, backgroundColor: '#f9f9f9', marginBottom: 16 },
  registerBtn: { backgroundColor: '#28a745', height: 50, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginTop: 10, elevation: 2 },
  registerBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 10 },
  footerText: { fontSize: 15, color: '#666' },
  loginLink: { fontSize: 15, color: '#007BFF', fontWeight: 'bold' }
});