import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';

const MY_LIBRARY = [
  {
    id: 2,
    title: 'Nhà Giả Kim',
    author: 'Paulo Coelho',
    rating: 4.9,
    progress: '45%',
    coverUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400',
  },
  {
    id: 1,
    title: 'Đắc Nhân Tâm',
    author: 'Dale Carnegie',
    rating: 4.8,
    progress: '80%',
    coverUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400',
  }
];

export default function LibraryScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📚 Sách Đang Đọc</Text>
      
      <ScrollView showsVerticalScrollIndicator={false}>
        {MY_LIBRARY.map((book) => (
          <TouchableOpacity 
            key={book.id}
            style={styles.bookItem}
            onPress={() => navigation.navigate('BookDetail', book)}
          >
            <Image source={{ uri: book.coverUrl }} style={styles.cover} />
            <View style={styles.info}>
              <Text style={styles.bookTitle}>{book.title}</Text>
              <Text style={styles.bookAuthor}>{book.author}</Text>
              <Text style={styles.rating}>⭐ {book.rating}</Text>
              
              <View style={styles.progressContainer}>
                <View style={[styles.progressBar, { width: book.progress }]} />
              </View>
              <Text style={styles.progressText}>Đã đọc: {book.progress}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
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
  bookAuthor: { fontSize: 13, color: '#666' },
  rating: { fontSize: 13, fontWeight: 'bold', color: '#FF9500' },
  progressContainer: { height: 6, backgroundColor: '#e9ecef', borderRadius: 3, marginTop: 6 },
  progressBar: { height: 6, backgroundColor: '#28a745', borderRadius: 3 },
  progressText: { fontSize: 12, color: '#28a745', fontWeight: '600', marginTop: 2 }
});