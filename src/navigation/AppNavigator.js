import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons'; // <-- Import bộ icon của Expo

// Import các màn hình
import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import LibraryScreen from '../screens/LibraryScreen';
import SearchScreen from '../screens/SearchScreen';
import ProfileScreen from '../screens/ProfileScreen';
import BookDetailScreen from '../screens/BookDetailScreen';
import ReaderScreen from '../screens/ReaderScreen';
import CommentScreen from '../screens/CommentScreen';
import NotificationScreen from '../screens/NotificationScreen';
import ReadingHistoryScreen from '../screens/profile/ReadingHistoryScreen';
import BookmarkScreen from '../screens/profile/BookmarkScreen';
import ContactScreen from '../screens/profile/ContactScreen';
import AuthorDetailScreen from '../screens/AuthorDetailScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// 1. Cấu hình Tab với Icon
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: true,
        tabBarActiveTintColor: '#007BFF',
        tabBarInactiveTintColor: 'gray',
        // Thiết lập icon tương ứng cho từng Tab
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Library') {
            iconName = focused ? 'library' : 'library-outline';
          } else if (route.name === 'Search') {
            iconName = focused ? 'search' : 'search-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Trang Chủ' }} />
      <Tab.Screen name="Library" component={LibraryScreen} options={{ title: 'Thư Viện' }} />
      <Tab.Screen name="Search" component={SearchScreen} options={{ title: 'Tìm Kiếm' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Tài Khoản' }} />
    </Tab.Navigator>
  );
}

// 2. Root Stack
export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="Splash">
      <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Register" component={RegisterScreen} options={{ headerShown: false }} />
      <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
      <Stack.Screen name="BookDetail" component={BookDetailScreen} options={{ title: 'Chi Tiết Sách' }} />
      <Stack.Screen name="AuthorDetail" component={AuthorDetailScreen} options={{ title: 'Thông Tin Tác Giả' }} />
      <Stack.Screen name="Reader" component={ReaderScreen} options={{ title: 'Đọc Sách' }} />
      <Stack.Screen name="Comment" component={CommentScreen} options={{ title: 'Bình Luận & Đánh Giá' }} />
      <Stack.Screen name="Notification" component={NotificationScreen} options={{ title: 'Thông Báo' }} />
      <Stack.Screen name="ReadingHistory" component={ReadingHistoryScreen} options={{ title: 'Lịch Sử Đọc' }} />
      <Stack.Screen name="Bookmark" component={BookmarkScreen} options={{ title: 'Sách Đã Lưu' }} />
      <Stack.Screen name="Contact" component={ContactScreen} options={{ title: 'Liên Hệ Hỗ Trợ' }} />
    </Stack.Navigator>
  );
}