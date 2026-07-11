import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';

// Kho dữ liệu tiểu sử Tác giả mẫu
const AUTHOR_DATABASE = {
  'Dale Carnegie': {
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
    birth: '1888 - 1955',
    nationality: 'Mỹ',
    bio: 'Dale Breckenridge Carnegie là một nhà văn và nhà thuyết trình Mỹ và là người phát triển các lớp tự giáo dục, nghệ thuật bán hàng, huấn luyện đoàn thể, nói trước công chúng và các kỹ năng giao tiếp giữa mọi người.'
  },
  'Paulo Coelho': {
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    birth: '1947 - Nay',
    nationality: 'Brazil',
    bio: 'Paulo Coelho là một tiểu thuyết gia nổi tiếng người Brazil. Ông được biết đến nhiều nhất với tác phẩm "Nhà Giả Kim", cuốn sách đã trở thành một trong những tựa sách bán chạy nhất lịch sử thế giới.'
  },
  'Yuval Noah Harari': {
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    birth: '1976 - Nay',
    nationality: 'Israel',
    bio: 'Yuval Noah Harari là một nhà sử học người Israel và là giáo sư khoa Lịch sử tại Đại học Hebrew Jerusalem. Ông nổi tiếng toàn cầu với các cuốn sách viết về lịch sử và tương lai của loài người.'
  },
  'Stanton E. Samenow': {
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    birth: '1941 - Nay',
    nationality: 'Mỹ',
    bio: 'Stanton E. Samenow là một nhà tâm lý học lâm sàng người Mỹ, chuyên gia nghiên cứu sâu rộng về hành vi tội phạm và tâm lý học pháp y trong hàng chục năm.'
  },
  'Nguyễn Nhật Ánh': {
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
    birth: '1955 - Nay',
    nationality: 'Việt Nam',
    bio: 'Nguyễn Nhật Ánh là một trong những nhà văn hiện đại xuất sắc nhất Việt Nam. Ông được biết đến qua nhiều tác phẩm văn học mang đề tài tuổi trẻ và tình yêu gắn liền với tuổi học trò.'
  }
};

// Kho tất cả các sách (để tự động lọc ra sách của tác giả đang xem)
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

export default function AuthorDetailScreen({ route, navigation }) {
  const { authorName = 'Dale Carnegie' } = route.params || {};

  // Lấy thông tin tác giả, nếu không có trong database thì dùng thông tin mặc định
  const authorInfo = AUTHOR_DATABASE[authorName] || {
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400',
    birth: 'Chưa rõ năm sinh',
    nationality: 'Chưa rõ quốc tịch',
    bio: 'Thông tin chi tiết về tác giả này đang được ứng dụng tiếp tục cập nhật trong thời gian tới.'
  };

  // Lọc ra các cuốn sách của đúng tác giả này
  const authorBooks = ALL_BOOKS.filter(book => book.author === authorName);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      {/* --- PHẦN 1: THÔNG TIN TÁC GIẢ --- */}
      <View style={styles.headerCard}>
        <Image source={{ uri: authorInfo.avatar }} style={styles.avatar} />
        <Text style={styles.authorName}>{authorName}</Text>
        <Text style={styles.metaText}>📍 Quốc tịch: {authorInfo.nationality}  |  📅 {authorInfo.birth}</Text>
        
        <View style={styles.divider} />
        <Text style={styles.bioTitle}>Tiểu sử & Sự nghiệp:</Text>
        <Text style={styles.bioText}>{authorInfo.bio}</Text>
      </View>

      {/* --- PHẦN 2: DANH SÁCH SÁCH CỦA TÁC GIẢ --- */}
      <Text style={styles.sectionTitle}>
        📚 Các sách của tác giả ({authorBooks.length}):
      </Text>

      {authorBooks.map(book => (
        <TouchableOpacity 
          key={book.id}
          style={styles.bookCard}
          onPress={() => navigation.push('BookDetail', book)} // Dùng push để chuyển sách mượt mà
        >
          <Image source={{ uri: book.coverUrl }} style={styles.bookCover} />
          <View style={styles.bookInfo}>
            <View style={styles.row}>
              <Text style={styles.bookTitle}>{book.title}</Text>
              <Text style={styles.catTag}>{book.category}</Text>
            </View>
            <Text style={styles.rating}>⭐ {book.rating} / 5.0</Text>
            <Text style={styles.tapText}>Nhấn để xem chi tiết sách ➔</Text>
          </View>
        </TouchableOpacity>
      ))}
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