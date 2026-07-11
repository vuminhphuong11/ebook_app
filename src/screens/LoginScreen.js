import React, { useState } from 'react';
import { 
  View, Text, StyleSheet, TextInput, TouchableOpacity, 
  Alert, KeyboardAvoidingView, Platform, ScrollView 
} from 'react-native';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // Kiểm tra dữ liệu rỗng
    if (!email.trim() || !password.trim()) {
      Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ Email và Mật khẩu!');
      return;
    }

    // Giả lập kiểm tra tài khoản (sau này thay bằng gọi API Backend)
    if (email.toLowerCase() === 'admin@gmail.com' && password === '123456') {
      Alert.alert('Thành công', 'Đăng nhập thành công!');
      navigation.replace('MainTabs');
    } else {
      // Tạm thời cho phép pass hết để bạn dễ test app
      navigation.replace('MainTabs');
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.logo}>📚</Text>
          <Text style={styles.title}>Đăng Nhập</Text>
          <Text style={styles.subtitle}>Chào mừng bạn quay trở lại ứng dụng!</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Email / Tài khoản</Text>
          <TextInput 
            style={styles.input}
            placeholder="Nhập email của bạn (vd: admin@gmail.com)"
            placeholderTextColor="#999"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />

          <Text style={styles.label}>Mật khẩu</Text>
          <TextInput 
            style={styles.input}
            placeholder="Nhập mật khẩu (vd: 123456)"
            placeholderTextColor="#999"
            secureTextEntry={true}
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity style={styles.forgotPass}>
            <Text style={styles.forgotText}>Quên mật khẩu?</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
            <Text style={styles.loginBtnText}>ĐĂNG NHẬP</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Bạn chưa có tài khoản? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={styles.registerLink}>Đăng ký ngay</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scrollContainer: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  header: { alignItems: 'center', marginBottom: 36 },
  logo: { fontSize: 50, marginBottom: 10 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1a1a1a' },
  subtitle: { fontSize: 15, color: '#666', marginTop: 6 },
  form: { marginBottom: 24 },
  label: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 6 },
  input: { 
    height: 50, borderWidth: 1, borderColor: '#e0e0e0', borderRadius: 10, 
    paddingHorizontal: 16, fontSize: 16, backgroundColor: '#f9f9f9', marginBottom: 16 
  },
  forgotPass: { alignSelf: 'flex-end', marginBottom: 24 },
  forgotText: { color: '#007BFF', fontSize: 14, fontWeight: '500' },
  loginBtn: { 
    backgroundColor: '#007BFF', height: 50, borderRadius: 10, 
    justifyContent: 'center', alignItems: 'center', elevation: 2 
  },
  loginBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 10 },
  footerText: { fontSize: 15, color: '#666' },
  registerLink: { fontSize: 15, color: '#007BFF', fontWeight: 'bold' }
});