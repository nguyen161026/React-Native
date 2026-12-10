import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  StatusBar,
} from 'react-native';
import { styles } from './styles';
import HeaderBar from './components/HeaderBar';
import FilterChips from './components/FilterChips';
import PlaceCard from './components/PlaceCard';
import DetailModal from './components/DetailModal';

const HERO_BG =
  'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=1200&q=80';

const CATEGORIES = ['Tất cả', 'Biển & Đảo', 'Check-in', 'Ẩm thực'];

const PLACES = [
  {
    id: '1',
    name: 'Hòn Mun',
    category: 'Biển & Đảo',
    rating: '4.9',
    tag: 'Lặn ngắm san hô',
    desc: 'Khu bảo tồn biển nổi tiếng với làn nước xanh ngọc và hệ sinh thái san hô đa dạng tại vịnh Nha Trang.',
  },
  {
    id: '2',
    name: 'Tháp Bà Ponagar',
    category: 'Check-in',
    rating: '4.8',
    tag: 'Di sản Chăm Pa',
    desc: 'Quần thể kiến trúc Chăm cổ kính nằm trên đồi Cù Lao, mang nét đẹp trầm mặc giữa lòng phố biển.',
  },
  {
    id: '3',
    name: 'Bún Chả Cá Ninh Hòa',
    category: 'Ẩm thực',
    rating: '4.7',
    tag: 'Đặc sản địa phương',
    desc: 'Nước dùng thanh ngọt hầm từ xương cá, kết hợp chả cá thu dai ngon và rau sống tươi mát.',
  },
  {
    id: '4',
    name: 'Bãi Dài Cam Lâm',
    category: 'Biển & Đảo',
    rating: '4.8',
    tag: 'Biển hoang sơ',
    desc: 'Bờ cát trắng mịn trải dài, sóng êm dịu, lý tưởng để nghỉ dưỡng và đón bình minh.',
  },
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [searchText, setSearchText] = useState('');
  const [favorites, setFavorites] = useState(['1']);
  const [activePlace, setActivePlace] = useState(null);
  const [showSummary, setShowSummary] = useState(false);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredPlaces = PLACES.filter((item) => {
    const matchCat = selectedCategory === 'Tất cả' || item.category === selectedCategory;
    const matchQuery =
      item.name.toLowerCase().includes(searchText.trim().toLowerCase()) ||
      item.tag.toLowerCase().includes(searchText.trim().toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <ImageBackground source={{ uri: HERO_BG }} style={styles.bg} resizeMode="cover">
      <View style={styles.overlay}>
        <SafeAreaView style={styles.safeArea}>
          <StatusBar barStyle="light-content" />

          <HeaderBar
            totalFavorites={favorites.length}
            onOpenInfo={() => setShowSummary((prev) => !prev)}
          />

          {showSummary && (
            <View style={styles.summaryBanner}>
              <Text style={styles.summaryText}>
                Đang hiển thị {filteredPlaces.length}/{PLACES.length} địa điểm · Đã lưu{' '}
                {favorites.length} mục yêu thích.
              </Text>
            </View>
          )}

          <View style={styles.searchBox}>
            <TextInput
              value={searchText}
              onChangeText={setSearchText}
              placeholder="Tìm địa điểm, món ngon..."
              placeholderTextColor="rgba(255,255,255,0.7)"
              style={styles.searchInput}
            />
            {searchText.length > 0 && (
              <TouchableOpacity onPress={() => setSearchText('')}>
                <Text style={styles.clearBtn}>✕</Text>
              </TouchableOpacity>
            )}
          </View>

          <FilterChips
            categories={CATEGORIES}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />

          <ScrollView
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          >
            {filteredPlaces.length === 0 ? (
              <View style={styles.emptyBox}>
                <Text style={styles.emptyText}>Không tìm thấy địa điểm phù hợp.</Text>
              </View>
            ) : (
              filteredPlaces.map((place) => (
                <PlaceCard
                  key={place.id}
                  item={place}
                  isFavorite={favorites.includes(place.id)}
                  onToggleFav={toggleFavorite}
                  onSelectPlace={setActivePlace}
                />
              ))
            )}
          </ScrollView>

          <DetailModal place={activePlace} onClose={() => setActivePlace(null)} />
        </SafeAreaView>
      </View>
    </ImageBackground>
  );
}