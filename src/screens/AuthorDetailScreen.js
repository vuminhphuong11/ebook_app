import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { api } from '../api';

const AUTHOR_DATABASE = {
  'Dale Carnegie': { avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400', birth: '1888 - 1955', nationality: 'Mỹ', bio: 'Dale Breckenridge Carnegie là một nhà văn và nhà thuyết trình Mỹ nổi tiếng...' },
  'Paulo Coelho': { avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400', birth: '1947 - Nay', nationality: 'Brazil', bio: 'Paulo Coelho là tiểu thuyết gia nổi tiếng người Brazil với tác phẩm Nhà Giả Kim...' }
};

export default function AuthorDetailScreen({ route, navigation }) {
  const { authorName = 'Dale Carnegie', authorId } = route.params || {};
  const [authorBooks, setAuthorBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const authorInfo = AUTHOR_DATABASE[authorName] || {
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400',
    birth: 'Chưa rõ năm sinh', nationality: 'Chưa rõ quốc tịch',
    bio: 'Thông tin chi tiết về tác giả đang được cập nhật trong hệ thống.'
  };

  useEffect(() => {
    fetchAuthorBooks();
  }, [authorName, authorId]);

  const fetchAuthorBooks = async () => {
    try {
      setLoading(true);
      // Gọi API lấy sách của tác giả này
      const res = await api.books.getAll(authorId ? { authorId } : { search: authorName });
      if (res && res.data) {
        setAuthorBooks(res.data);
      }
    } catch (error) {
      console.log('Lỗi tải sách tác giả:', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <View style={styles.headerCard}>
        <Image source={{ uri: authorInfo.avatar }} style={styles.avatar} />
        <Text style={styles.authorName}>{authorName}</Text>
        <Text style={styles.metaText}>📍 Quốc tịch: {authorInfo.nationality}  |  📅 {authorInfo.birth}</Text>
        
        <View style={styles.divider} />
        <Text style={styles.bioTitle}>Tiểu sử & Sự nghiệp:</Text>
        <Text style={styles.bioText}>{authorInfo.bio}</Text>
      </View>

      <Text style={styles.sectionTitle}>📚 Các sách của tác giả ({authorBooks.length}):</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#007BFF" style={{ marginTop: 20 }} />
      ) : authorBooks.length === 0 ? (
        <Text style={{ color: '#888', textAlign: 'center', marginTop: 10 }}>Chưa có thêm tác phẩm nào của tác giả này trong hệ thống.</Text>
      ) : (
        authorBooks.map(book => (
          <TouchableOpacity 
            key={book.id}
            style={styles.bookCard}
            onPress={() => navigation.push('BookDetail', { slug: book.slug, id: book.id })}
          >
            <Image source={{ uri: book.coverUrl || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400' }} style={styles.bookCover} />
            <View style={styles.bookInfo}>
              <View style={styles.row}>
                <Text style={styles.bookTitle}>{book.title}</Text>
                <Text style={styles.catTag}>{book.genres?.[0]?.genre?.name || 'Sách'}</Text>
              </View>
              <Text style={styles.rating}>⭐ 4.8 / 5.0</Text>
              <Text style={styles.tapText}>Nhấn để xem chi tiết sách ➔</Text>
            </View>
          </TouchableOpacity>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  headerCard: { backgroundColor: '#fff', borderRadius: 16, padding: 20, alignItems: 'center', marginBottom: 20, elevation: 3, borderWidth: 1, borderColor: '#eee' },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 12, borderWidth: 3, borderColor: '#007BFF' },
  authorName: { fontSize: 22, fontWeight: 'bold', color: '#1a1a1a', marginBottom: 4 },
  metaText: { fontSize: 14, color: '#666', marginBottom: 16 },
  divider: { width: '100%', height: 1, backgroundColor: '#eee', marginBottom: 14 },
  bioTitle: { alignSelf: 'flex-start', fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 6 },
  bioText: { fontSize: 15, color: '#444', lineHeight: 22, textAlign: 'justify' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#222', marginBottom: 12 },
  bookCard: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 12, padding: 12, marginBottom: 12, elevation: 2, borderWidth: 1, borderColor: '#eee' },
  bookCover: { width: 65, height: 95, borderRadius: 8, backgroundColor: '#eee' },
  bookInfo: { flex: 1, marginLeft: 14, justifyContent: 'center' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  bookTitle: { fontSize: 16, fontWeight: 'bold', color: '#222', flex: 1, marginRight: 6 },
  catTag: { fontSize: 11, backgroundColor: '#e3f2fd', color: '#0d6efd', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, fontWeight: 'bold' },
  rating: { fontSize: 13, fontWeight: 'bold', color: '#FF9500', marginBottom: 6 },
  tapText: { fontSize: 12, color: '#007BFF', fontStyle: 'italic' }
});