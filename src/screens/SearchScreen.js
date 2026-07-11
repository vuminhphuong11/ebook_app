import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, TextInput, ScrollView } from 'react-native';

// Bổ sung thêm nhiều thể loại mới
const CATEGORIES = ['Tất cả', 'Tâm lý', 'Tiểu thuyết', 'Lịch sử', 'Khoa học'];

// Kho sách phong phú được mở rộng với 9 cuốn
const ALL_BOOKS = [
  { id: 1, title: 'Đắc Nhân Tâm', author: 'Dale Carnegie', category: 'Tâm lý', rating: 4.8, coverUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400' },
  { id: 5, title: 'Quẳng Gánh Lo Đi Và Vui Sống', author: 'Dale Carnegie', category: 'Tâm lý', rating: 4.9, coverUrl: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400' },
  { id: 2, title: 'Nhà Giả Kim', author: 'Paulo Coelho', category: 'Tiểu thuyết', rating: 4.9, coverUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400' },
  { id: 6, title: 'Brida', author: 'Paulo Coelho', category: 'Tiểu thuyết', rating: 4.5, coverUrl: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400' },
  { id: 3, title: 'Sapiens - Lược Sử Loài Người', author: 'Yuval Noah Harari', category: 'Lịch sử', rating: 4.7, coverUrl: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400' },
  { id: 7, title: 'Homo Deus - Lược Sử Tương Lai', author: 'Yuval Noah Harari', category: 'Khoa học', rating: 4.8, coverUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400' },
  { id: 4, title: 'Tâm Lý Học Tội Phạm', author: 'Stanton E. Samenow', category: 'Tâm lý', rating: 4.6, coverUrl: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400' },
  { id: 8, title: 'Mắt Biếc', author: 'Nguyễn Nhật Ánh', category: 'Tiểu thuyết', rating: 4.9, coverUrl: 'https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=400' },
  { id: 9, title: 'Tôi Thấy Hoa Vàng Trên Cỏ Xanh', author: 'Nguyễn Nhật Ánh', category: 'Tiểu thuyết', rating: 4.8, coverUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400' }
];

export default function SearchScreen({ navigation }) {
  const [keyword, setKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');

  const filteredBooks = ALL_BOOKS.filter((book) => {
    const matchKeyword = book.title.toLowerCase().includes(keyword.toLowerCase()) || 
                         book.author.toLowerCase().includes(keyword.toLowerCase());
    const matchCategory = selectedCategory === 'Tất cả' || book.category === selectedCategory;
    return matchKeyword && matchCategory;
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔍 Kho Sách & Phân Loại</Text>
      
      {/* Ô tìm kiếm */}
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

      {/* Lọc theo thể loại */}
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
                <Text style={[styles.categoryText, isSelected && styles.categoryTextSelected]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <Text style={styles.sectionTitle}>Kết quả tìm thấy ({filteredBooks.length} sách):</Text>
      
      <ScrollView showsVerticalScrollIndicator={false}>
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <View key={book.id} style={styles.resultItem}>
              {/* Bấm vào ảnh/tên sách -> Vào chi tiết sách */}
              <TouchableOpacity style={styles.bookTouch} onPress={() => navigation.navigate('BookDetail', book)}>
                <Image source={{ uri: book.coverUrl }} style={styles.cover} />
                <View style={styles.info}>
                  <View style={styles.row}>
                    <Text style={styles.bookTitle}>{book.title}</Text>
                    <Text style={styles.catTag}>{book.category}</Text>
                  </View>
                  <Text style={styles.rating}>⭐ {book.rating} / 5.0</Text>
                </View>
              </TouchableOpacity>

              {/* Bấm vào tên tác giả -> Vào thẳng trang tiểu sử tác giả */}
              <TouchableOpacity 
                style={styles.authorLinkBtn}
                onPress={() => navigation.navigate('AuthorDetail', { authorName: book.author })}
              >
                <Text style={styles.authorLinkText}>✍️ Tác giả: <Text style={{ textDecorationLine: 'underline', fontWeight: 'bold' }}>{book.author}</Text> ➔</Text>
              </TouchableOpacity>
            </View>
          ))
        ) : (
          <Text style={styles.noResult}>Không tìm thấy cuốn sách nào!</Text>
        )}
      </ScrollView>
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
  
  // Nút link tác giả bên dưới thẻ sách
  authorLinkBtn: { backgroundColor: '#f8f9fa', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 6, borderTopWidth: 1, borderColor: '#f0f0f0' },
  authorLinkText: { fontSize: 13, color: '#0056b3' },

  noResult: { textAlign: 'center', color: '#888', marginTop: 40, fontSize: 15 }
});