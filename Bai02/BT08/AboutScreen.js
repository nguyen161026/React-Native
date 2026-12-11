// screens/AboutScreen.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import TravelHeader from '../components/TravelHeader';

export default function AboutScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <TravelHeader title="Giới thiệu" onOpenDrawer={() => navigation.openDrawer()} />
      <View style={styles.card}>
        <Text style={styles.title}>Về TravellingApp</Text>
        <Text style={styles.text}>
          Ứng dụng thực hành React Native kết hợp Tab, Drawer và Stack Navigation do sinh viên A Nguyên (Lớp CD_CNTT18B) thực hiện.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9' },
  card: { margin: 16, backgroundColor: '#FFFFFF', borderRadius: 16, padding: 18 },
  title: { fontSize: 18, fontWeight: 'bold', color: '#0F172A', marginBottom: 8 },
  text: { fontSize: 14, color: '#475569', lineHeight: 21 },
});