import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { api } from '../api';

export default function ReaderScreen({ route, navigation }) {
  const { bookId, title = "Đọc Sách", chapterNumber = 1 } = route.params || {};
  const [chapterData, setChapterData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentChapNum, setCurrentChapNum] = useState(chapterNumber);

  useEffect(() => {
    if (bookId) {
      fetchChapterContent(currentChapNum);
    } else {
      setLoading(false);
    }
  }, [currentChapNum]);

  const fetchChapterContent = async (chapNum) => {
    try {
      setLoading(true);
      const res = await api.chapters.read(bookId, chapNum, 1);
      if (res && res.data) {
        setChapterData(res.data);
        // Tự động gọi API cập nhật tiến độ đọc lên server
        if (res.data.chapter?.id) {
          api.progress.update(bookId, res.data.chapter.id, 1).catch(() => {});
        }
      }
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể tải nội dung chương này!');
    } finally {
      setLoading(false);
    }
  };

  const handleNextChapter = () => {
    if (chapterData?.navigation?.nextChapter) {
      setCurrentChapNum(chapterData.navigation.nextChapter.chapterNumber);
    } else {
      Alert.alert('Thông báo', 'Bạn đã đọc đến chương cuối cùng của sách!');
    }
  };

  const handlePrevChapter = () => {
    if (chapterData?.navigation?.prevChapter) {
      setCurrentChapNum(chapterData.navigation.prevChapter.chapterNumber);
    } else {
      Alert.alert('Thông báo', 'Đây là chương đầu tiên!');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.bookTitle} numberOfLines={1}>{title}</Text>
        <Text style={styles.chapter}>{chapterData?.chapter?.title || `Chương ${currentChapNum}`}</Text>
      </View>

      {loading ? (
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <ActivityIndicator size="large" color="#007BFF" />
        </View>
      ) : (
        <ScrollView style={styles.contentArea} showsVerticalScrollIndicator={false}>
          <Text style={styles.text}>
            {chapterData?.reading?.content || "Nội dung chương này đang được cập nhật..."}
          </Text>

          {/* Thanh điều hướng Chương */}
          <View style={styles.navRow}>
            <TouchableOpacity style={styles.navBtn} onPress={handlePrevChapter}>
              <Text style={styles.navBtnText}>⬅ Chương Trước</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.navBtn, { backgroundColor: '#28a745' }]} onPress={handleNextChapter}>
              <Text style={styles.navBtnText}>Chương Tiếp ➡</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}

      <View style={styles.footer}>
        <TouchableOpacity style={styles.commentBtn} onPress={() => navigation.navigate('Comment', { bookId, bookTitle: title })}>
          <Text style={styles.commentBtnText}>💬 Bình luận & Đánh giá</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fafafa' },
  header: { padding: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderColor: '#eee', alignItems: 'center' },
  bookTitle: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  chapter: { fontSize: 14, color: '#888', marginTop: 4 },
  contentArea: { flex: 1, padding: 20 },
  text: { fontSize: 18, lineHeight: 28, color: '#2c3e50', textAlign: 'justify', paddingBottom: 20 },
  navRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 30, paddingBottom: 20 },
  navBtn: { backgroundColor: '#6c757d', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 8 },
  navBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  footer: { padding: 16, backgroundColor: '#fff', borderTopWidth: 1, borderColor: '#eee' },
  commentBtn: { backgroundColor: '#007BFF', padding: 12, borderRadius: 8, alignItems: 'center' },
  commentBtnText: { color: '#fff', fontSize: 16, fontWeight: '600' }
});