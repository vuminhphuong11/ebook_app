import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { api } from '../../api';

export default function BookmarkScreen({ navigation }) {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const fetchBookmarks = async () => {
    try {
      setLoading(true);
      const res = await api.bookmarks.getList();
      if (res && res.data) {
        setBookmarks(res.data);
      }
    } catch (error) {
      console.log('Lỗi tải bookmark:', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveBookmark = async (bookId) => {
    try {
      await api.bookmarks.toggle(bookId);
      fetchBookmarks(); // Tải lại danh sách sau khi xóa
    } catch (error) { console.log(error); }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📑 Sách Đã Đánh Dấu</Text>
      
      {loading ? (
        <ActivityIndicator size="large" color="#007BFF" style={{ marginTop: 40 }} />
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          {bookmarks.length === 0 ? (
            <Text style={{ textAlign: 'center', color: '#888', marginTop: 30 }}>Bạn chưa đánh dấu bookmark cuốn sách nào.</Text>
          ) : (
            bookmarks.map((item, index) => {
              const book = item.book || item;
              return (
                <View key={index} style={styles.card}>
                  <TouchableOpacity style={styles.touch} onPress={() => navigation.navigate('BookDetail', { slug: book.slug, id: book.id })}>
                    <Image source={{ uri: book.coverUrl || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400' }} style={styles.cover} />
                    <View style={styles.info}>
                      <Text style={styles.bookTitle} numberOfLines={1}>{book.title || 'Sách không tên'}</Text>
                      <Text style={styles.author}>Tác giả: {book.author?.username || 'Ẩn danh'}</Text>
                      <Text style={styles.status}>Đã lưu vào danh sách</Text>
                    </View>
                  </TouchableOpacity>
                  
                  <TouchableOpacity style={styles.removeBtn} onPress={() => handleRemoveBookmark(book.id)}>
                    <Text style={styles.removeText}>✖ Xóa</Text>
                  </TouchableOpacity>
                </View>
              );
            })
          )}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8f9fa' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16, color: '#1a1a1a' },
  card: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 10, padding: 10, marginBottom: 12, elevation: 1, alignItems: 'center', justifyContent: 'space-between' },
  touch: { flexDirection: 'row', flex: 1, alignItems: 'center' },
  cover: { width: 55, height: 80, borderRadius: 6, backgroundColor: '#eee' },
  info: { marginLeft: 12, flex: 1 },
  bookTitle: { fontSize: 16, fontWeight: 'bold', color: '#222' },
  author: { fontSize: 13, color: '#666', marginTop: 4 },
  status: { fontSize: 12, color: '#28a745', marginTop: 4, fontWeight: '600' },
  removeBtn: { padding: 8 },
  removeText: { color: '#dc3545', fontSize: 13, fontWeight: 'bold' }
});