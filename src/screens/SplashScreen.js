import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const token = await AsyncStorage.getItem('access_token');
        setTimeout(() => {
          if (token) {
            navigation.replace('MainTabs');
          } else {
            navigation.replace('Login');
          }
        }, 2000);
      } catch (error) {
        navigation.replace('Login');
      }
    };

    checkLoginStatus();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>📚</Text>
      <Text style={styles.title}>Book Reading App</Text>
      <ActivityIndicator size="large" color="#007BFF" style={{ marginTop: 20 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#ffffff' },
  icon: { fontSize: 60, marginBottom: 10 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#333333' }
});