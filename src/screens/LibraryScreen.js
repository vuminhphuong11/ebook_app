import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, ActivityIndicator, RefreshControl } from 'react-native';
import { api } from '../api';

export default function LibraryScreen({ navigation }) {
  const [readingList, setReadingList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchMyProgress();
  }, []);

  const fetchMyProgress = async () => {
    try {
      setLoading(true);
      const res = await api.progress.getAll();
      if (res && res.data) {
        setReadingList(res.data);
      }
    } catch (error) {
      console.log('Lỗi tải thư viện:', error.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📚 Sách Đang Đọc</Text>
      
      {loading ? (
        <ActivityIndicator size="large" color="#007BFF" style={{ marginTop: 50 }} />
      ) : (
        <ScrollView 
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchMyProgress(); }} />}
        >
          {readingList.length === 0 ? (
            <Text style={{ textAlign: 'center', color: '#888', marginTop: 30 }}>Bạn chưa có tiến độ đọc cuốn sách nào.</Text>
          ) : (
            readingList.map((item, index) => {
              const book = item.book || {};
              const progressPct = item.percentage ? `${item.percentage}%` : '10%';
              
              return (
                <TouchableOpacity 
                  key={index}
                  style={styles.bookItem}
                  onPress={() => navigation.navigate('BookDetail', { slug: book.slug, id: item.bookId })}
                >
                  <Image source={{ uri: book.coverUrl || 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400' }} style={styles.cover} />
                  <View style={styles.info}>
                    <Text style={styles.bookTitle}>{book.title || 'Sách không tên'}</Text>
                    <Text style={styles.bookAuthor}>Đang đọc: {item.chapter?.title || `Chương ${item.currentPage}`}</Text>
                    
                    <View style={styles.progressContainer}>
                      <View style={[styles.progressBar, { width: progressPct }]} />
                    </View>
                    <Text style={styles.progressText}>Tiến độ: {progressPct}</Text>
                  </View>
                </TouchableOpacity>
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
  bookItem: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 10, padding: 12, marginBottom: 12, elevation: 2 },
  cover: { width: 70, height: 100, borderRadius: 6, backgroundColor: '#eee' },
  info: { flex: 1, marginLeft: 12, justifyContent: 'space-between' },
  bookTitle: { fontSize: 17, fontWeight: 'bold', color: '#222' },
  bookAuthor: { fontSize: 13, color: '#666', marginTop: 4 },
  progressContainer: { height: 6, backgroundColor: '#e9ecef', borderRadius: 3, marginTop: 10 },
  progressBar: { height: 6, backgroundColor: '#28a745', borderRadius: 3 },
  progressText: { fontSize: 12, color: '#28a745', fontWeight: '600', marginTop: 4 }
});