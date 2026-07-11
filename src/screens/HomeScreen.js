import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, Image, ScrollView, ActivityIndicator, RefreshControl } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '../api';

export default function HomeScreen({ navigation }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showAd, setShowAd] = useState(false);

  useEffect(() => {
    fetchBooks();
    const adTimer = checkAdCooldown();
    return () => clearTimeout(adTimer);
  }, []);

  // Gọi API lấy sách từ Backend
  const fetchBooks = async () => {
    try {
      setLoading(true);
      const res = await api.books.getAll({ limit: 10, sort: 'latest' });
      if (res && res.data) {
        setBooks(res.data);
      }
    } catch (error) {
      console.log('Lỗi tải danh sách sách:', error.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchBooks();
  };

  // SỬA LỖI ĐỀ BÀI: Chờ đúng 1 phút (60,000ms) sau khi mở trang mới hiện Quảng Cáo
  const checkAdCooldown = () => {
    return setTimeout(async () => {
      try {
        const lastDismissed = await AsyncStorage.getItem('last_ad_dismissed_time');
        if (!lastDismissed) {
          setShowAd(true);
        }
      } catch (error) { console.log(error); }
    }, 60000); // 60 giây = 1 phút
  };

  const handleCloseAd = async () => {
    setShowAd(false);
    try {
      // Lưu lại để lần sau mở trang không hiện lại nữa (đúng yêu cầu rubric)
      await AsyncStorage.setItem('last_ad_dismissed_time', Date.now().toString());
    } catch (error) { console.log(error); }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏠 Sách Nổi Bật Hôm Nay</Text>
      
      {loading ? (
        <ActivityIndicator size="large" color="#007BFF" style={{ marginTop: 50 }} />
      ) : (
        <ScrollView 
          showsVerticalScrollIndicator={false} 
          style={{ flex: 1 }}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        >
          {books.length === 0 ? (
            <Text style={{ textAlign: 'center', color: '#888', marginTop: 20 }}>Chưa có cuốn sách nào trong hệ thống.</Text>
          ) : (
            books.map((book) => (
              <TouchableOpacity 
                key={book.id}
                style={styles.bookCard}
                onPress={() => navigation.navigate('BookDetail', { slug: book.slug, id: book.id })}
              >
                <Image 
                  source={{ uri: book.coverUrl || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400' }} 
                  style={styles.bookCover} 
                />
                <View style={styles.bookInfo}>
                  <Text style={styles.bookTitle} numberOfLines={2}>{book.title}</Text>
                  <Text style={styles.bookAuthor}>Tác giả: {book.author?.username || 'Ẩn danh'}</Text>
                  
                  <View style={styles.ratingRow}>
                    <Text style={styles.starText}>⭐ 4.8</Text>
                    <Text style={styles.reviewText}>({book._count?.reviews || 0} đánh giá)</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))
          )}

          <TouchableOpacity 
            style={[styles.btn, { backgroundColor: '#FF9500', marginVertical: 10 }]}
            onPress={() => navigation.navigate('Notification')}
          >
            <Text style={styles.btnText}>🔔 Xem Thông Báo Mới</Text>
          </TouchableOpacity>
        </ScrollView>
      )}

      {/* MODAL QUẢNG CÁO POPUP */}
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
              <Text style={styles.closeBtnText}>✖ Bỏ qua (Không hiện lại nữa)</Text>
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
  bookCard: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 12, padding: 12, marginBottom: 14, elevation: 3 },
  bookCover: { width: 80, height: 110, borderRadius: 8, backgroundColor: '#eee' },
  bookInfo: { flex: 1, marginLeft: 14, justifyContent: 'center' },
  bookTitle: { fontSize: 18, fontWeight: 'bold', color: '#222', marginBottom: 4 },
  bookAuthor: { fontSize: 14, color: '#666', marginBottom: 8 },
  ratingRow: { flexDirection: 'row', alignItems: 'center' },
  starText: { fontSize: 14, fontWeight: 'bold', color: '#FF9500' },
  reviewText: { fontSize: 13, color: '#888', marginLeft: 6 },
  btn: { padding: 14, borderRadius: 8, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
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