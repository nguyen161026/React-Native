import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';
import ProductCard from './components/ProductCard';

const PRODUCTS = [
  {
    id: '1',
    name: 'Bàn phím cơ Keychron K2',
    price: 2150000,
    description: 'Bàn phím cơ không dây 75%, switch Gateron G Pro, hỗ trợ Mac/Windows.',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',
  },
  {
    id: '2',
    name: 'Chuột không dây Logitech MX Master 3S',
    price: 2490000,
    description: 'Cảm biến 8000 DPI, cuộn từ tính MagSpeed, click êm ái cho lập trình.',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
  },
  {
    id: '3',
    name: 'Tai nghe Sony WH-1000XM5',
    price: 6990000,
    description: 'Chống ồn chủ động hàng đầu, pin 30 giờ, đeo nhẹ và êm tai.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
  },
  {
    id: '4',
    name: 'Màn hình LG UltraGear 27 inch IPS',
    price: 5800000,
    description: 'Độ phân giải Full HD/QHD, tấm nền IPS màu chuẩn, tần số quét cao.',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400',
  },
  {
    id: '5',
    name: 'Ổ cứng SSD Samsung T7 1TB',
    price: 2650000,
    description: 'SSD di động USB 3.2 Gen 2, tốc độ đọc lên tới 1050 MB/s, nhỏ gọn.',
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400',
  },
  {
    id: '6',
    name: 'Giá đỡ Laptop nhôm CNC',
    price: 420000,
    description: 'Hợp kim nhôm tản nhiệt tốt, nâng tầm mắt chuẩn công thái học.',
    image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=400',
  },
];

export default function App() {
  const [search, setSearch] = useState('');

  const filteredProducts = PRODUCTS.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = (product) => {
    Alert.alert('Đã thêm vào giỏ', `${product.name} - ${product.price.toLocaleString('vi-VN')}đ`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

      <View style={styles.header}>
        <Text style={styles.title}>TechStore • A Nguyên</Text>
        <Text style={styles.subtitle}>Lớp CD_CNTT18B • {filteredProducts.length} sản phẩm</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Tìm kiếm thiết bị công nghệ..."
          placeholderTextColor="#94A3B8"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard product={item} onAdd={handleAdd} />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
    marginBottom: 10,
  },
  searchInput: {
    backgroundColor: '#F1F5F9',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    color: '#0F172A',
  },
  listContent: {
    padding: 16,
  },
});