import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import TravelHeader from '../components/TravelHeader';
import CategoryList from '../components/CategoryList';
import DestinationCard from '../components/DestinationCard';

export const DESTINATIONS = [
  {
    id: '1',
    name: 'Vịnh Nha Trang & Hòn Mun',
    location: 'Nha Trang, Khánh Hòa',
    category: 'Biển đảo',
    description: 'Nước biển xanh trong, rạn san hô đa dạng và nhiều trải nghiệm lặn ngắm biển, dạo thuyền.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600',
  },
  {
    id: '2',
    name: 'Thác Dray Nur',
    location: 'Krông Ana, Đắk Lắk',
    category: 'Thiên nhiên',
    description: 'Thác nước hùng vĩ giữa núi rừng Tây Nguyên, không khí mát mẻ và khung cảnh hoang sơ.',
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=600',
  },
  {
    id: '3',
    name: 'Bãi Dài Cam Ranh',
    location: 'Cam Lâm, Khánh Hòa',
    category: 'Biển đảo',
    description: 'Bờ cát trắng mịn trải dài, sóng êm dịu, lý tưởng để nghỉ dưỡng và ngắm bình minh.',
    image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=600',
  },
  {
    id: '4',
    name: 'Hồ Lắk',
    location: 'Liên Sơn, Đắk Lắk',
    category: 'Văn hóa',
    description: 'Hồ nước ngọt tự nhiên rộng lớn gắn liền với nét văn hóa đặc sắc của buôn làng Tây Nguyên.',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600',
  },
  {
    id: '5',
    name: 'Tháp Bà Ponagar',
    location: 'Nha Trang, Khánh Hòa',
    category: 'Văn hóa',
    description: 'Quần thể kiến trúc Chăm Pa cổ kính nằm trên đồi Cù Lao, mang đậm giá trị lịch sử.',
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?w=600',
  },
  {
    id: '6',
    name: 'Cao Nguyên & Rừng Thông',
    location: 'Tây Nguyên',
    category: 'Thiên nhiên',
    description: 'Không gian xanh mát, đường đèo uốn lượn và cảnh sắc thiên nhiên trong lành.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600',
  },
];

const CATEGORIES = ['Tất cả', 'Biển đảo', 'Thiên nhiên', 'Văn hóa'];

export default function HomeScreen({ navigation, favorites, onToggleFavorite }) {
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');

  const filtered =
    selectedCategory === 'Tất cả'
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.category === selectedCategory);

  const renderHeader = () => (
    <View>
      <View style={styles.banner}>
        <Text style={styles.bannerTag}>TravellingApp</Text>
        <Text style={styles.bannerTitle}>Khám Phá Điểm Đến Đáng Nhớ</Text>
        <Text style={styles.bannerDesc}>
          Gợi ý các địa điểm du lịch biển đảo, thiên nhiên và văn hóa nổi bật.
        </Text>
      </View>

      <CategoryList
        categories={CATEGORIES}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <TravelHeader
        title="TravellingApp"
        subtitle="Xin chào, A Nguyên • Lớp CD_CNTT18B"
        onOpenDrawer={() => navigation.openDrawer()}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <DestinationCard
            item={item}
            isFavorite={favorites.includes(item.id)}
            onPress={(dest) => navigation.navigate('Detail', { destination: dest })}
            onToggleFavorite={onToggleFavorite}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  listContent: {
    padding: 16,
  },
  banner: {
    backgroundColor: '#115E59',
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
  },
  bannerTag: {
    color: '#99F6E4',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  bannerDesc: {
    color: '#E6FFFA',
    fontSize: 13,
    marginTop: 6,
    lineHeight: 19,
  },
});