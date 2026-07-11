import React, { useState, useEffect } from 'react';
import { 
  View, Text, StyleSheet, TextInput, TouchableOpacity, 
  ScrollView, KeyboardAvoidingView, Platform, Alert, ActivityIndicator 
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '../api';

export default function CommentScreen({ route }) {
  const { bookId = "1", bookTitle = "Sách" } = route.params || {};
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  
  const [newComment, setNewComment] = useState('');
  const [selectedStar, setSelectedStar] = useState(5);
  const [userInfo, setUserInfo] = useState({ username: 'Khách', email: '' });

  useEffect(() => {
    loadUserAndComments();
  }, [bookId]);

  const loadUserAndComments = async () => {
    try {
      setLoading(true);
      // Lấy thông tin user đã đăng nhập
      const userStr = await AsyncStorage.getItem('user_info');
      if (userStr) {
        setUserInfo(JSON.parse(userStr));
      }

      // Gọi API lấy danh sách review của sách từ Backend
      const res = await api.reviews.getList(bookId);
      if (res && res.data) {
        setComments(res.data);
      }
    } catch (error) {
      console.log('Lỗi tải đánh giá:', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSendComment = async () => {
    if (!newComment.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập nội dung nhận xét của bạn!');
      return;
    }

    try {
      setSubmitting(true);
      // Gọi API gửi review mới lên server
      const res = await api.reviews.create(bookId, selectedStar, newComment.trim());
      
      if (res) {
        Alert.alert('Thành công', 'Cảm ơn bạn đã gửi đánh giá!');
        setNewComment('');
        // Tải lại danh sách review để thấy bài mới của mình
        loadUserAndComments();
      }
    } catch (error) {
      Alert.alert('Lỗi', error.message || 'Bạn cần đăng nhập để gửi đánh giá hoặc bạn đã đánh giá sách này rồi.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>⭐ Đánh Giá: {bookTitle}</Text>

        <View style={styles.writeBox}>
          <Text style={styles.subTitle}>Viết nhận xét của {userInfo.username}:</Text>
          
          <View style={styles.starRow}>
            <Text style={{ fontSize: 15, color: '#333', marginRight: 10 }}>Chọn điểm:</Text>
            {[1, 2, 3, 4, 5].map((star) => (
              <TouchableOpacity key={star} onPress={() => setSelectedStar(star)}>
                <Text style={{ fontSize: 26, marginHorizontal: 4 }}>
                  {star <= selectedStar ? '⭐' : '☆'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TextInput
            style={styles.input}
            placeholder="Hãy chia sẻ cảm nhận của bạn về cuốn sách này..."
            placeholderTextColor="#999"
            multiline
            numberOfLines={3}
            value={newComment}
            onChangeText={setNewComment}
          />

          <TouchableOpacity 
            style={[styles.sendBtn, submitting && { backgroundColor: '#80bdff' }]} 
            onPress={handleSendComment}
            disabled={submitting}
          >
            {submitting ? <ActivityIndicator color="#fff" /> : <Text style={styles.sendBtnText}>GỬI ĐÁNH GIÁ</Text>}
          </TouchableOpacity>
        </View>

        <Text style={[styles.subTitle, { marginTop: 10, marginBottom: 12 }]}>
          Cộng đồng nhận xét ({comments.length}):
        </Text>

        {loading ? (
          <ActivityIndicator size="large" color="#007BFF" />
        ) : comments.length === 0 ? (
          <Text style={{ textAlign: 'center', color: '#888', marginTop: 10 }}>Chưa có đánh giá nào cho sách này. Hãy là người đầu tiên!</Text>
        ) : (
          comments.map((item) => (
            <View key={item.id} style={styles.commentCard}>
              <View style={styles.commentHeader}>
                <View style={styles.avatar}><Text style={styles.avatarText}>{(item.user?.username || 'U').charAt(0).toUpperCase()}</Text></View>
                <View style={{ flex: 1, marginLeft: 10 }}>
                  <Text style={styles.userName}>{item.user?.username || 'Người dùng ẩn danh'}</Text>
                  <Text style={styles.timeText}>{new Date(item.createdAt).toLocaleDateString('vi-VN')}</Text>
                </View>
                <Text style={styles.userStar}>{'⭐'.repeat(item.rating || 5)}</Text>
              </View>
              <Text style={styles.commentContent}>{item.content}</Text>
            </View>
          ))
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8f9fa' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 16, color: '#1a1a1a' },
  subTitle: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 8 },
  writeBox: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 20, elevation: 2, borderWidth: 1, borderColor: '#eee' },
  starRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  input: { backgroundColor: '#f9f9f9', borderWidth: 1, borderColor: '#e0e0e0', borderRadius: 8, padding: 12, fontSize: 15, textAlignVertical: 'top', minHeight: 80, marginBottom: 12 },
  sendBtn: { backgroundColor: '#007BFF', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  sendBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
  commentCard: { backgroundColor: '#fff', padding: 14, borderRadius: 10, marginBottom: 12, borderBottomWidth: 1, borderColor: '#eee' },
  commentHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#6c757d', justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  userName: { fontWeight: 'bold', fontSize: 15, color: '#222' },
  timeText: { fontSize: 12, color: '#888' },
  userStar: { fontSize: 12 },
  commentContent: { fontSize: 15, color: '#444', lineHeight: 22 }
});