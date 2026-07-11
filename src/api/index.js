import { apiClient } from './client';

export const api = {
  // --- 1. AUTHENTICATION ---
  auth: {
    login: (email, password) => apiClient('/auth/login', { method: 'POST', body: { email, password } }),
    register: (email, username, password) => apiClient('/auth/register', { method: 'POST', body: { email, username, password } }),
    logout: (refreshToken) => apiClient('/auth/logout', { method: 'POST', body: { refreshToken } }),
  },

  // --- 2. BOOKS ---
  books: {
    getAll: (params = '') => apiClient(`/books${params ? `?${new URLSearchParams(params)}` : ''}`),
    getBySlug: (slug) => apiClient(`/books/${slug}`),
  },

  // --- 3. CHAPTERS ---
  chapters: {
    getList: (bookId) => apiClient(`/books/${bookId}/chapters`),
    read: (bookId, chapterNumber, page = 1) => apiClient(`/books/${bookId}/chapters/${chapterNumber}/read?page=${page}`),
  },

  // --- 4. REVIEWS (Bình luận & Đánh giá) ---
  reviews: {
    getList: (bookId, sort = 'latest') => apiClient(`/books/${bookId}/reviews?sort=${sort}`),
    create: (bookId, rating, content) => apiClient(`/books/${bookId}/reviews`, { method: 'POST', body: { rating, content } }),
  },

  // --- 5. PROGRESS & BOOKMARKS ---
  progress: {
    getAll: () => apiClient('/progress'),
    update: (bookId, chapterId, currentPage) => apiClient('/progress', { method: 'POST', body: { bookId, chapterId, currentPage } }),
  },
  bookmarks: {
    toggle: (bookId, chapterId = null) => apiClient('/bookmarks', { method: 'POST', body: { bookId, ...(chapterId && { chapterId }) } }),
    getList: () => apiClient('/bookmarks'),
  },

  // --- 6. RECOMMENDATIONS ---
  recommendations: {
    getTrending: () => apiClient('/recommendations/trending'),
    getForYou: () => apiClient('/recommendations/for-you'),
  },
// --- 7. SEARCH ---
  search: {
    query: (keyword) => apiClient(`/search?q=${keyword}&type=book`),
  }
};