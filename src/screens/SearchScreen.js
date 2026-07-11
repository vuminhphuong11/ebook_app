import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, TextInput, ScrollView, ActivityIndicator } from 'react-native';
import { api } from '../api';

const CATEGORIES = ['Tất cả', 'Tâm lý', 'Tiểu thuyết', 'Lịch sử', 'Khoa học'];

export default function SearchScreen({ navigation }) {
  const [keyword, setKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Tự động gọi API khi đổi từ khóa hoặc thể loại
    const delayDebounceFn = setTimeout(() => {
      fetchBooks();
    }, 500); // Chờ 0.5s sau khi gõ xong mới gọi API cho đỡ lag máy chủ

    return () => clearTimeout(delayDebounceFn);
  }, [keyword, selectedCategory]);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const params = {};
      if (keyword.trim()) params.search = keyword.trim();
      // Nếu sau này bạn có ID của thể loại thì gắn thêm params.genreId vào đây
      
      const res = await api.search.query(keyword.trim())
      if (res && res.data) {
        setBooks(res.data);
      }
    } catch (error) {
      console.log('Lỗi tìm kiếm:', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔍 Kho Sách & Tìm Kiếm</Text>
      
      <View style={styles.searchContainer}>
        <TextInput 
          style={styles.searchInput}
          placeholder="Nhập tên sách hoặc tên tác giả..."
          placeholderTextColor="#999"
          value={keyword}
          onChangeText={setKeyword}
        />
        {keyword.length > 0 && (
          <TouchableOpacity onPress={() => setKeyword('')} style={styles.clearBtn}>
            <Text style={styles.clearText}>✖</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={{ height: 50, marginBottom: 10 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryScroll}>
          {CATEGORIES.map((cat, index) => {
            const isSelected = selectedCategory === cat;
            return (
              <TouchableOpacity 
                key={index}
                style={[styles.categoryBadge, isSelected && styles.categorySelected]}
                onPress={() => setSelectedCategory(cat)}
              >
                <Text style={[styles.categoryText, isSelected && styles.categoryTextSelected]}>{cat}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <Text style={styles.sectionTitle}>Kết quả tìm thấy ({books.length} sách):</Text>
      
      {loading ? (
        <ActivityIndicator size="large" color="#007BFF" style={{ marginTop: 40 }} />
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          {books.length > 0 ? (
            books.map((book) => {
              const authorName = book.author?.username || 'Ẩn danh';
              return (
                <View key={book.id} style={styles.resultItem}>
                  <TouchableOpacity style={styles.bookTouch} onPress={() => navigation.navigate('BookDetail', { slug: book.slug, id: book.id })}>
                    <Image source={{ uri: book.coverUrl || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400' }} style={styles.cover} />
                    <View style={styles.info}>
                      <View style={styles.row}>
                        <Text style={styles.bookTitle} numberOfLines={1}>{book.title}</Text>
                        <Text style={styles.catTag}>{book.genres?.[0]?.genre?.name || 'Sách'}</Text>
                      </View>
                      <Text style={styles.rating}>⭐ 4.8 / 5.0</Text>
                    </View>
                  </TouchableOpacity>

                  <TouchableOpacity 
                    style={styles.authorLinkBtn}
                    onPress={() => navigation.navigate('AuthorDetail', { authorName, authorId: book.author?.id })}
                  >
                    <Text style={styles.authorLinkText}>✍️ Tác giả: <Text style={{ textDecorationLine: 'underline', fontWeight: 'bold' }}>{authorName}</Text> ➔</Text>
                  </TouchableOpacity>
                </View>
              );
            })
          ) : (
            <Text style={styles.noResult}>Không tìm thấy cuốn sách nào phù hợp!</Text>
          )}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8f9fa' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12, color: '#1a1a1a' },
  searchContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  searchInput: { flex: 1, height: 46, backgroundColor: '#fff', borderRadius: 10, paddingHorizontal: 16, borderWidth: 1, borderColor: '#ddd', fontSize: 15 },
  clearBtn: { position: 'absolute', right: 12, padding: 4 },
  clearText: { color: '#888', fontSize: 16 },
  categoryScroll: { alignItems: 'center', paddingRight: 10 },
  categoryBadge: { paddingHorizontal: 16, paddingVertical: 8, backgroundColor: '#e9ecef', borderRadius: 20, marginRight: 8, borderWidth: 1, borderColor: '#dee2e6' },
  categorySelected: { backgroundColor: '#007BFF', borderColor: '#007BFF' },
  categoryText: { fontSize: 14, color: '#495057', fontWeight: '500' },
  categoryTextSelected: { color: '#fff', fontWeight: 'bold' },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#555', marginBottom: 10 },
  resultItem: { backgroundColor: '#fff', borderRadius: 10, padding: 10, marginBottom: 12, borderWidth: 1, borderColor: '#eee', elevation: 1 },
  bookTouch: { flexDirection: 'row', marginBottom: 8 },
  cover: { width: 60, height: 85, borderRadius: 6, backgroundColor: '#eee' },
  info: { flex: 1, marginLeft: 12, justifyContent: 'center' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  bookTitle: { fontSize: 16, fontWeight: 'bold', color: '#222', flex: 1, marginRight: 6 },
  catTag: { fontSize: 11, backgroundColor: '#e3f2fd', color: '#0d6efd', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, fontWeight: '600' },
  rating: { fontSize: 13, fontWeight: 'bold', color: '#FF9500' },
  authorLinkBtn: { backgroundColor: '#f8f9fa', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 6, borderTopWidth: 1, borderColor: '#f0f0f0' },
  authorLinkText: { fontSize: 13, color: '#0056b3' },
  noResult: { textAlign: 'center', color: '#888', marginTop: 40, fontSize: 15 }
});