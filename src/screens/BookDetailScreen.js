import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, ActivityIndicator } from 'react-native';
import { api } from '../api';

export default function BookDetailScreen({ route, navigation }) {
  const { slug, id } = route.params || {};
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      fetchBookDetail();
    } else {
      setLoading(false);
    }
  }, [slug]);

  const fetchBookDetail = async () => {
    try {
      setLoading(true);
      const res = await api.books.getBySlug(slug);
      if (res && res.data) {
        setBook(res.data);
      }
    } catch (error) {
      console.log('Lỗi tải chi tiết sách:', error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center' }]}>
        <ActivityIndicator size="large" color="#007BFF" />
      </View>
    );
  }

  if (!book) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ fontSize: 16, color: '#666' }}>Không tìm thấy thông tin cuốn sách này!</Text>
      </View>
    );
  }

  const authorName = book.author?.username || "Ẩn danh";
  const genreName = book.genres?.[0]?.genre?.name || "Chưa phân loại";

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Image 
        source={{ uri: book.coverUrl || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400" }} 
        style={styles.bookCover} 
      />
      
      <Text style={styles.title}>{book.title}</Text>
      
      <View style={styles.catBadge}>
        <Text style={styles.catText}>🏷️ Thể loại: {genreName}</Text>
      </View>

      <TouchableOpacity 
        style={styles.authorBtn}
        onPress={() => navigation.navigate('AuthorDetail', { authorName, authorId: book.author?.id })}
      >
        <Text style={styles.authorBtnText}>✍️ Tác giả: <Text style={{ textDecorationLine: 'underline', fontWeight: 'bold' }}>{authorName}</Text></Text>
        <Text style={styles.tapHint}>(Nhấn để xem tiểu sử & các sách cùng tác giả)</Text>
      </TouchableOpacity>
      
      <View style={styles.ratingBadge}>
        <Text style={styles.ratingText}>⭐ 4.8 / 5.0</Text>
        <Text style={styles.ratingSub}>• ({book._count?.chapters || 0} chương)</Text>
      </View>

      <Text style={styles.sectionTitle}>Giới thiệu sách:</Text>
      <Text style={styles.intro}>
        {book.description || "Cuốn sách này chưa có bài giới thiệu chi tiết."}
      </Text>

      <TouchableOpacity 
        style={styles.readBtn}
        onPress={() => navigation.navigate('Reader', { bookId: book.id || id, title: book.title, chapterNumber: 1 })}
      >
        <Text style={styles.readBtnText}>📖 BẮT ĐẦU ĐỌC NGAY</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.readBtn, { backgroundColor: '#007BFF', marginTop: 12 }]}
        onPress={() => navigation.navigate('Comment', { bookId: book.id || id, bookTitle: book.title })}
      >
        <Text style={styles.readBtnText}>💬 XEM & VIẾT ĐÁNH GIÁ</Text>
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