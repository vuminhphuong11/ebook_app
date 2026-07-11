import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';

export default function BookDetailScreen({ route, navigation }) {
  const { 
    title = "Tên sách chưa xác định", 
    author = "Dale Carnegie",
    category = "Tâm lý",
    rating = 4.8,
    coverUrl = "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400"
  } = route.params || {};

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Ảnh bìa sách */}
      <Image source={{ uri: coverUrl }} style={styles.bookCover} />
      
      <Text style={styles.title}>{title}</Text>
      
      {/* Nhãn thể loại */}
      <View style={styles.catBadge}>
        <Text style={styles.catText}>🏷️ Thể loại: {category}</Text>
      </View>

      {/* NÚT BẤM VÀO TÁC GIẢ */}
      <TouchableOpacity 
        style={styles.authorBtn}
        onPress={() => navigation.navigate('AuthorDetail', { authorName: author })}
      >
        <Text style={styles.authorBtnText}>✍️ Tác giả: <Text style={{ textDecorationLine: 'underline', fontWeight: 'bold' }}>{author}</Text></Text>
        <Text style={styles.tapHint}>(Nhấn để xem tiểu sử & các sách cùng tác giả)</Text>
      </TouchableOpacity>
      
      {/* Rating */}
      <View style={styles.ratingBadge}>
        <Text style={styles.ratingText}>⭐ {rating} / 5.0</Text>
        <Text style={styles.ratingSub}>• Được yêu thích nhất</Text>
      </View>

      <Text style={styles.sectionTitle}>Giới thiệu sách:</Text>
      <Text style={styles.intro}>
        Cuốn sách thuộc thể loại <Text style={{ fontWeight: 'bold' }}>{category}</Text> này là một kiệt tác đem đến cho bạn những tri thức sâu sắc và góc nhìn mới mẻ về cuộc sống. Nội dung lôi cuốn từ những trang đầu tiên, giúp người đọc vừa giải trí vừa đúc kết được nhiều bài học kinh nghiệm quý báu...
      </Text>

      <TouchableOpacity 
        style={styles.readBtn}
        onPress={() => navigation.navigate('Reader', { title })}
      >
        <Text style={styles.readBtnText}>📖 BẮT ĐẦU ĐỌC NGAY</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 24, alignItems: 'center' },
  bookCover: { width: 160, height: 230, borderRadius: 12, marginBottom: 16, elevation: 6, backgroundColor: '#eee' },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', color: '#1a1a1a', marginBottom: 10 },
  catBadge: { backgroundColor: '#e3f2fd', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 16, marginBottom: 14 },
  catText: { color: '#0d6efd', fontWeight: 'bold', fontSize: 14 },
  
  // Nút bấm tác giả
  authorBtn: { backgroundColor: '#f1f8ff', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 10, borderWidth: 1, borderColor: '#c8e1ff', alignItems: 'center', marginBottom: 16, width: '100%' },
  authorBtnText: { fontSize: 16, color: '#0056b3' },
  tapHint: { fontSize: 12, color: '#666', marginTop: 2, fontStyle: 'italic' },

  ratingBadge: { flexDirection: 'row', backgroundColor: '#fff8e1', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: '#ffe082', marginBottom: 24 },
  ratingText: { fontSize: 15, fontWeight: 'bold', color: '#f57f17' },
  ratingSub: { fontSize: 15, color: '#7f6000', marginLeft: 6 },
  sectionTitle: { alignSelf: 'flex-start', fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 8 },
  intro: { fontSize: 15, color: '#444', textAlign: 'justify', lineHeight: 24, marginBottom: 30 },
  readBtn: { backgroundColor: '#28a745', paddingVertical: 14, paddingHorizontal: 40, borderRadius: 30, width: '100%', alignItems: 'center', elevation: 3 },
  readBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});