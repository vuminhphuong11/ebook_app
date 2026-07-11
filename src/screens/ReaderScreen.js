import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

export default function ReaderScreen({ route, navigation }) {
  const { title = "Sách" } = route.params || {};

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.bookTitle}>{title}</Text>
        <Text style={styles.chapter}>Chương 1: Khởi đầu</Text>
      </View>

      <ScrollView style={styles.contentArea}>
        <Text style={styles.text}>
          "Đây là nội dung văn bản của cuốn sách. Trong quá trình phát triển ứng dụng sau này, phần này sẽ được render từ API hoặc file ePub/PDF...\n\n
          Bạn có thể thêm các tính năng như thay đổi màu nền (Dark Mode), tăng giảm kích thước font chữ hoặc vuốt để chuyển trang ở màn hình này."
        </Text>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.commentBtn}
          onPress={() => navigation.navigate('Comment')}
        >
          <Text style={styles.commentBtnText}>💬 Bình luận & Đánh giá</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fafafa' },
  header: { padding: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderColor: '#eee', alignItems: 'center' },
  bookTitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  chapter: { fontSize: 14, color: '#888', marginTop: 4 },
  contentArea: { flex: 1, padding: 20 },
  text: { fontSize: 18, lineHeight: 28, color: '#2c3e50', textAlign: 'justify' },
  footer: { padding: 16, backgroundColor: '#fff', borderTopWidth: 1, borderColor: '#eee' },
  commentBtn: { backgroundColor: '#007BFF', padding: 12, borderRadius: 8, alignItems: 'center' },
  commentBtnText: { color: '#fff', fontSize: 16, fontWeight: '600' }
});