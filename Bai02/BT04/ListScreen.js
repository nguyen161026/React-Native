import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

export const ITEMS = [
  {
    id: '1',
    title: 'React Native & Expo Cơ Bản',
    category: 'Mobile',
    duration: '16 bài học',
    summary: 'Xây dựng giao diện component, quản lý state, FlatList và điều hướng đa màn hình.',
  },
  {
    id: '2',
    title: 'Node.js, Express & REST API',
    category: 'Backend',
    duration: '20 bài học',
    summary: 'Thiết kế route, middleware, kết nối cơ sở dữ liệu và triển khai ứng dụng web.',
  },
  {
    id: '3',
    title: 'Cơ Sở Dữ Liệu SQL Server & MongoDB',
    category: 'Database',
    duration: '15 bài học',
    summary: 'Thiết kế lược đồ dữ liệu quan hệ và NoSQL, tối ưu truy vấn và quản lý dữ liệu.',
  },
  {
    id: '4',
    title: 'Đồ Họa Vector Với Adobe Illustrator',
    category: 'Design',
    duration: '12 bài học',
    summary: 'Dựng hình vector, đồ họa logo, bao bì và xuất tài nguyên chuẩn cho thiết kế.',
  },
];

export default function ListScreen({ navigation }) {
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.itemCard}
      activeOpacity={0.8}
      onPress={() => navigation.navigate('Detail', { item })}
    >
      <View style={styles.row}>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.duration}>{item.duration}</Text>
      </View>
      <Text style={styles.itemTitle}>{item.title}</Text>
      <Text style={styles.hint}>Chạm để xem chi tiết →</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={ITEMS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  list: {
    padding: 16,
  },
  itemCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  category: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  duration: {
    fontSize: 12,
    color: '#64748B',
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  hint: {
    fontSize: 12,
    color: '#1E3A8A',
    marginTop: 8,
    fontWeight: '600',
  },
});