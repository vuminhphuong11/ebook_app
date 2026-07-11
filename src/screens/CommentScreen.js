import React, { useState } from 'react';
import { 
  View, Text, StyleSheet, TextInput, TouchableOpacity, 
  ScrollView, KeyboardAvoidingView, Platform, Alert 
} from 'react-native';

// Danh sách bình luận mẫu ban đầu
const INITIAL_COMMENTS = [
  { id: '1', user: 'Nguyễn Văn A', rating: 5, content: 'Sách rất hay, đọc xong thấy thay đổi góc nhìn nhiều!', time: '2 giờ trước' },
  { id: '2', user: 'Trần Thị B', rating: 4, content: 'Nội dung cuốn hút, tuy nhiên phần đầu hơi chậm.', time: '1 ngày trước' }
];

export default function CommentScreen() {
  const [comments, setComments] = useState(INITIAL_COMMENTS);
  const [newComment, setNewComment] = useState('');
  const [selectedStar, setSelectedStar] = useState(5); // Mặc định chọn 5 sao

  // Hàm xử lý gửi đánh giá
  const handleSendComment = () => {
    if (!newComment.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập nội dung nhận xét của bạn!');
      return;
    }

    const newEntry = {
      id: Date.now().toString(),
      user: 'Bạn (Minh Phương)', // Tên người dùng hiện tại
      rating: selectedStar,
      content: newComment.trim(),
      time: 'Vừa xong'
    };

    // Thêm nhận xét mới vào đầu danh sách
    setComments([newEntry, ...comments]);
    setNewComment('');
    Alert.alert('Thành công', 'Cảm ơn bạn đã gửi đánh giá!');
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined} 
      style={styles.container}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>⭐ Đánh Giá & Bình Luận</Text>

        {/* --- KHUNG NGƯỜI DÙNG VIẾT ĐÁNH GIÁ --- */}
        <View style={styles.writeBox}>
          <Text style={styles.subTitle}>Viết nhận xét của bạn:</Text>
          
          {/* Bộ chọn số Sao */}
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

          {/* Ô nhập bình luận */}
          <TextInput
            style={styles.input}
            placeholder="Hãy chia sẻ cảm nhận của bạn về cuốn sách này..."
            placeholderTextColor="#999"
            multiline
            numberOfLines={3}
            value={newComment}
            onChangeText={setNewComment}
          />

          <TouchableOpacity style={styles.sendBtn} onPress={handleSendComment}>
            <Text style={styles.sendBtnText}>GỬI ĐÁNH GIÁ</Text>
          </TouchableOpacity>
        </View>

        {/* --- DANH SÁCH BÌNH LUẬN --- */}
        <Text style={[styles.subTitle, { marginTop: 10, marginBottom: 12 }]}>
          Cộng đồng nhận xét ({comments.length}):
        </Text>

        {comments.map((item) => (
          <View key={item.id} style={styles.commentCard}>
            <View style={styles.commentHeader}>
              <View style={styles.avatar}><Text style={styles.avatarText}>{item.user.charAt(0)}</Text></View>
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={styles.userName}>{item.user}</Text>
                <Text style={styles.timeText}>{item.time}</Text>
              </View>
              <Text style={styles.userStar}>{'⭐'.repeat(item.rating)}</Text>
            </View>
            <Text style={styles.commentContent}>{item.content}</Text>
          </View>
        ))}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8f9fa' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16, color: '#1a1a1a' },
  subTitle: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 8 },
  
  // Khung viết bình luận
  writeBox: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 20, elevation: 2, borderWidth: 1, borderColor: '#eee' },
  starRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  input: { backgroundColor: '#f9f9f9', borderWidth: 1, borderColor: '#e0e0e0', borderRadius: 8, padding: 12, fontSize: 15, textAlignVertical: 'top', minHeight: 80, marginBottom: 12 },
  sendBtn: { backgroundColor: '#007BFF', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  sendBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },

  // Card hiển thị bình luận
  commentCard: { backgroundColor: '#fff', padding: 14, borderRadius: 10, marginBottom: 12, borderBottomWidth: 1, borderColor: '#eee' },
  commentHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#6c757d', justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  userName: { fontWeight: 'bold', fontSize: 15, color: '#222' },
  timeText: { fontSize: 12, color: '#888' },
  userStar: { fontSize: 12 },
  commentContent: { fontSize: 15, color: '#444', lineHeight: 22 }
});