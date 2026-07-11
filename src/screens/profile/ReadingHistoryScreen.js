import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { api } from '../../api';

export default function ReadingHistoryScreen({ navigation }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.progress.getAll()
      .then(res => { if (res && res.data) setHistory(res.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🕒 Lịch Sử Đọc Sách</Text>
      
      {loading ? (
        <ActivityIndicator size="large" color="#007BFF" style={{ marginTop: 40 }} />
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          {history.length === 0 ? (
            <Text style={{ textAlign: 'center', color: '#888', marginTop: 30 }}>Bạn chưa đọc cuốn sách nào gần đây.</Text>
          ) : (
            history.map((item, index) => {
              const book = item.book || {};
              return (
                <TouchableOpacity 
                  key={index}
                  style={styles.card}
                  onPress={() => navigation.navigate('BookDetail', { slug: book.slug, id: item.bookId })}
                >
                  <Image source={{ uri: book.coverUrl || 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400' }} style={styles.cover} />
                  <View style={styles.info}>
                    <Text style={styles.bookTitle}>{book.title || 'Sách không tên'}</Text>
                    <Text style={styles.chapterText}>Lần cuối đọc: {item.chapter?.title || `Chương ${item.currentPage}`}</Text>
                    <Text style={styles.pctText}>Đã hoàn thành: {item.percentage || 10}%</Text>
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
  card: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 10, padding: 12, marginBottom: 12, elevation: 1 },
  cover: { width: 60, height: 85, borderRadius: 6, backgroundColor: '#eee' },
  info: { marginLeft: 14, justifyContent: 'center' },
  bookTitle: { fontSize: 16, fontWeight: 'bold', color: '#222' },
  chapterText: { fontSize: 13, color: '#555', marginTop: 4 },
  pctText: { fontSize: 12, color: '#007BFF', fontWeight: 'bold', marginTop: 4 }
});