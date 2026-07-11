import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, Image, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Danh sách sách mẫu có kèm ảnh bìa và rating
const FEATURED_BOOKS = [
  {
    id: 1,
    title: 'Đắc Nhân Tâm',
    author: 'Dale Carnegie',
    rating: 4.8,
    reviews: '2.5k',
    coverUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400',
  },
  {
    id: 2,
    title: 'Nhà Giả Kim',
    author: 'Paulo Coelho',
    rating: 4.9,
    reviews: '3.1k',
    coverUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400',
  },
  {
    id: 3,
    title: 'Sapiens - Lược Sử Loài Người',
    author: 'Yuval Noah Harari',
    rating: 4.7,
    reviews: '1.8k',
    coverUrl: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400',
  }
];

export default function HomeScreen({ navigation }) {
  const [showAd, setShowAd] = useState(false);

  useEffect(() => {
    checkAdCooldown();
  }, []);

  const checkAdCooldown = async () => {
    try {
      const lastDismissed = await AsyncStorage.getItem('last_ad_dismissed_time');
      const now = Date.now();
      const tenMinutes = 10 * 60 * 1000;
      if (!lastDismissed || (now - parseInt(lastDismissed)) > tenMinutes) {
        setShowAd(true);
      }
    } catch (error) { console.log(error); }
  };

  const handleCloseAd = async () => {
    setShowAd(false);
    try {
      await AsyncStorage.setItem('last_ad_dismissed_time', Date.now().toString());
    } catch (error) { console.log(error); }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏠 Sách Nổi Bật Hôm Nay</Text>
      
      {/* Danh sách sách có ảnh bìa và rating */}
      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
        {FEATURED_BOOKS.map((book) => (
          <TouchableOpacity 
            key={book.id}
            style={styles.bookCard}
            onPress={() => navigation.navigate('BookDetail', book)}
          >
            <Image source={{ uri: book.coverUrl }} style={styles.bookCover} />
            <View style={styles.bookInfo}>
              <Text style={styles.bookTitle}>{book.title}</Text>
              <Text style={styles.bookAuthor}>{book.author}</Text>
              
              {/* Hiển thị Rating */}
              <View style={styles.ratingRow}>
                <Text style={styles.starText}>⭐ {book.rating}</Text>
                <Text style={styles.reviewText}>({book.reviews} đánh giá)</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}

        <TouchableOpacity 
          style={[styles.btn, { backgroundColor: '#FF9500', marginVertical: 10 }]}
          onPress={() => navigation.navigate('Notification')}
        >
          <Text style={styles.btnText}>🔔 Xem Thông Báo Mới</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* MODAL QUẢNG CÁO */}
      <Modal animationType="fade" transparent={true} visible={showAd} onRequestClose={handleCloseAd}>
        <View style={styles.modalOverlay}>
          <View style={styles.adContainer}>
            <View style={styles.adBadge}><Text style={styles.adBadgeText}>QUẢNG CÁO</Text></View>
            <Text style={styles.adTitle}>🔥 Siêu Khuyến Mãi Sách VIP</Text>
            <Text style={styles.adDesc}>Giảm ngay 50% gói đọc sách không giới hạn cho thành viên mới!</Text>
            <TouchableOpacity style={styles.adActionBtn} onPress={handleCloseAd}>
              <Text style={styles.adActionText}>Nâng Cấp VIP Ngay</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.closeBtn} onPress={handleCloseAd}>
              <Text style={styles.closeBtnText}>✖ Bỏ qua (Không hiện lại trong 10p)</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8f9fa' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16, color: '#1a1a1a' },
  
  // Style Card Sách
  bookCard: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 12, padding: 12, marginBottom: 14, elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  bookCover: { width: 80, height: 110, borderRadius: 8, backgroundColor: '#eee' },
  bookInfo: { flex: 1, marginLeft: 14, justifyContent: 'center' },
  bookTitle: { fontSize: 18, fontWeight: 'bold', color: '#222', marginBottom: 4 },
  bookAuthor: { fontSize: 14, color: '#666', marginBottom: 8 },
  ratingRow: { flexDirection: 'row', alignItems: 'center' },
  starText: { fontSize: 14, fontWeight: 'bold', color: '#FF9500' },
  reviewText: { fontSize: 13, color: '#888', marginLeft: 6 },
  
  btn: { padding: 14, borderRadius: 8, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },

  // Style Popup Quảng cáo
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.6)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  adContainer: { width: '90%', backgroundColor: '#fff', borderRadius: 16, padding: 24, alignItems: 'center', elevation: 10 },
  adBadge: { backgroundColor: '#FF3B30', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, marginBottom: 12 },
  adBadgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  adTitle: { fontSize: 20, fontWeight: 'bold', color: '#222', textAlign: 'center', marginBottom: 10 },
  adDesc: { fontSize: 15, color: '#555', textAlign: 'center', lineHeight: 22, marginBottom: 24 },
  adActionBtn: { backgroundColor: '#007BFF', paddingVertical: 14, width: '100%', borderRadius: 10, alignItems: 'center', marginBottom: 12 },
  adActionText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  closeBtn: { paddingVertical: 10 },
  closeBtnText: { color: '#888', fontSize: 14, textDecorationLine: 'underline' }
});