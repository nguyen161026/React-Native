// screens/ContactScreen.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import TravelHeader from '../components/TravelHeader';

export default function ContactScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <TravelHeader title="Liên hệ" onOpenDrawer={() => navigation.openDrawer()} />
      <View style={styles.card}>
        <Text style={styles.title}>Hỗ trợ & Liên hệ</Text>
        <Text style={styles.text}>Sinh viên: A Nguyên • Lớp CD_CNTT18B</Text>
        <Text style={styles.text}>Khu vực: Nha Trang, Khánh Hòa</Text>
        <Text style={styles.text}>Email hỗ trợ: support@travellingapp.vn</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9' },
  card: { margin: 16, backgroundColor: '#FFFFFF', borderRadius: 16, padding: 18 },
  title: { fontSize: 18, fontWeight: 'bold', color: '#0F172A', marginBottom: 8 },
  text: { fontSize: 14, color: '#475569', marginTop: 4 },
});