import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  Image,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import ProductCard from './components/ProductCard';

const PRODUCTS = [
  {
    id: '1',
    name: 'Bánh căm đùm đĩa rút sẵn',
    price: 750000,
    category: 'Bánh căm',
    tag: 'HOT',
    desc: 'Niềng nhôm kết hợp căm thép mạ kẽm, lắp gọn cho xe số phổ thông.',
    image: 'https://down-vn.img.susercontent.com/file/vn-11134207-23030-pkjjv5mzp5nvf1',
  },
  {
    id: '2',
    name: 'Bánh căm niềng đen thể thao',
    price: 890000,
    category: 'Bánh căm',
    tag: 'MỚI',
    desc: 'Cấu hình căm đều, giữ form bánh ổn định khi đi phố hằng ngày.',
    image: 'https://down-vn.img.susercontent.com/file/vn-11134207-7ra0g-m8f0fhd39taf05',
  },
  {
    id: '3',
    name: 'Pô độ inox cổ 51',
    price: 990000,
    category: 'Bô',
    tag: 'SALE',
    desc: 'Thân inox gọn nhẹ, tiếng xả thoáng hơn pô zin cho bản độ.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRmgB6WHtuqn8UeM9U2dqcF-VdGXMpEc_WBJGywzcNZA&s=10',
  },
  {
    id: '4',
    name: 'Pô móc trầm cổ titan',
    price: 1650000,
    category: 'Bô',
    tag: 'HOT',
    desc: 'Giữ dáng gọn gàng, cân bằng âm trầm và nhiệt lượng khi chạy tour.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTd8fp4RHs6xRze440jZC1P6oN1cCLjlwfkbZtxtt2ZHuXMPu8QYBgynGo&s=10',
  },
  {
    id: '5',
    name: 'Dàn áo đỏ tem thể thao',
    price: 1450000,
    category: 'Dàn áo',
    tag: 'VIP',
    desc: 'Nhựa ABS đồng bộ ngàm cài, làm mới phần thân xe nhanh chóng.',
    image: 'https://down-vn.img.susercontent.com/file/vn-11134207-820l4-misljjcscb9e1e',
  },
  {
    id: '6',
    name: 'Dàn áo xám Adventure',
    price: 2150000,
    category: 'Dàn áo',
    tag: 'MỚI',
    desc: 'Bề mặt chống xước nhẹ, hợp xe đi đường dài và địa hình.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiiAf8rY191K5shq0DHv0HPwfzWdFsU1idwM_d1_BlZg&s=10',
  },
];

const CATEGORIES = ['Tất cả', 'Bánh căm', 'Bô', 'Dàn áo'];

export default function App() {
  const { width, height } = useWindowDimensions();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [sortBy, setSortBy] = useState('default');
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState({});
  const [darkMode, setDarkMode] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const orientation = width >= height ? 'Ngang (Landscape)' : 'Dọc (Portrait)';
  const deviceType = width < 520 ? 'Điện thoại' : width < 900 ? 'Máy tính bảng' : 'Màn hình lớn';
  const numColumns = 3;
  const aspectRatio = (width / Math.max(height, 1)).toFixed(2);
  const horizontalPadding = 12;
  const gap = 8;
  const cardWidth = Math.floor((width - horizontalPadding * 2 - gap * (numColumns - 1)) / numColumns);

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS.filter((item) => {
      const matchCat = selectedCategory === 'Tất cả' || item.category === selectedCategory;
      const matchSearch = item.name.toLowerCase().includes(search.trim().toLowerCase());
      return matchCat && matchSearch;
    });

    if (sortBy === 'asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    return list;
  }, [search, selectedCategory, sortBy]);

  const productRows = useMemo(() => {
    const rows = [];
    for (let i = 0; i < filteredProducts.length; i += numColumns) {
      rows.push(filteredProducts.slice(i, i + numColumns));
    }
    return rows;
  }, [filteredProducts]);

  const totalCartItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const totalCartPrice = Object.entries(cart).reduce((sum, [id, qty]) => {
    const product = PRODUCTS.find((p) => p.id === id);
    return sum + (product ? product.price * qty : 0);
  }, 0);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const addToCart = (item) => {
    setCart((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] || 0) + 1,
    }));
  };

  const clearCart = () => setCart({});

  const cycleSort = () => {
    setSortBy((prev) => (prev === 'default' ? 'asc' : prev === 'asc' ? 'desc' : 'default'));
  };

  const sortLabel =
    sortBy === 'default' ? 'Mặc định' : sortBy === 'asc' ? 'Giá tăng ↑' : 'Giá giảm ↓';

  const bg = darkMode ? '#0f172a' : '#eef6f3';
  const surface = darkMode ? '#1e293b' : '#ffffff';
  const textMain = darkMode ? '#f8fafc' : '#0f172a';
  const textSub = darkMode ? '#cbd5e1' : '#334155';

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: bg }]}>
      <ScrollView contentContainerStyle={[styles.container, { paddingHorizontal: horizontalPadding }]}>
        <View style={[styles.header, { backgroundColor: surface }]}>
          <View style={styles.headerTop}>
            <View>
              <Text style={[styles.appTitle, { color: textMain }]}>ScreenApp</Text>
              <Text style={[styles.meta, { color: textSub }]}>
                {Math.round(width)} × {Math.round(height)} px · Tỉ lệ {aspectRatio}
              </Text>
              <Text style={[styles.meta, { color: textSub }]}>
                {orientation} · {deviceType} · {numColumns} cột
              </Text>
            </View>

            <TouchableOpacity
              onPress={() => setDarkMode((prev) => !prev)}
              style={[styles.themeBtn, { backgroundColor: darkMode ? '#334155' : '#e2e8f0' }]}
            >
              <Text style={{ fontSize: 16 }}>{darkMode ? '☀️' : '🌙'}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.statsRow}>
            <Text style={[styles.statPill, { color: textMain, backgroundColor: darkMode ? '#334155' : '#f1f5f9' }]}>
              ❤️ {favorites.length} thích
            </Text>
            <Text style={[styles.statPill, { color: textMain, backgroundColor: darkMode ? '#334155' : '#f1f5f9' }]}>
              🛒 {totalCartItems} món ({totalCartPrice.toLocaleString('vi-VN')}đ)
            </Text>
            {totalCartItems > 0 ? (
              <TouchableOpacity onPress={clearCart} style={styles.clearBtn}>
                <Text style={styles.clearText}>Xóa giỏ</Text>
              </TouchableOpacity>
            ) : null}
          </View>
        </View>

        <View style={[styles.controls, { backgroundColor: surface }]}>
          <View style={styles.searchRow}>
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Tìm bánh căm, bô, dàn áo..."
              placeholderTextColor={darkMode ? '#64748b' : '#94a3b8'}
              style={[
                styles.input,
                {
                  color: textMain,
                  backgroundColor: darkMode ? '#0f172a' : '#f8fafc',
                  borderColor: darkMode ? '#334155' : '#cbd5e1',
                },
              ]}
            />
            <TouchableOpacity onPress={cycleSort} style={styles.sortBtn}>
              <Text style={styles.sortText}>{sortLabel}</Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <TouchableOpacity
                  key={cat}
                  onPress={() => setSelectedCategory(cat)}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: active ? '#0f766e' : darkMode ? '#334155' : '#e2e8f0',
                    },
                  ]}
                >
                  <Text style={[styles.chipText, { color: active ? '#ffffff' : textMain }]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {filteredProducts.length === 0 ? (
          <View style={[styles.emptyBox, { backgroundColor: surface }]}>
            <Text style={[styles.emptyText, { color: textSub }]}>
              Không tìm thấy sản phẩm phù hợp.
            </Text>
          </View>
        ) : (
          <View style={{ gap }}>
            {productRows.map((row, idx) => (
              <View key={idx} style={{ flexDirection: 'row', gap }}>
                {row.map((item) => (
                  <ProductCard
                    key={item.id}
                    item={item}
                    cardWidth={cardWidth}
                    darkMode={darkMode}
                    isFavorite={favorites.includes(item.id)}
                    onToggleFavorite={toggleFavorite}
                    onAddToCart={addToCart}
                    onPress={setSelectedItem}
                  />
                ))}
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      <Modal
        visible={!!selectedItem}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedItem(null)}
      >
        <View style={styles.modalOverlay}>
          {selectedItem ? (
            <View style={[styles.modalCard, { backgroundColor: surface }]}>
              <Image source={{ uri: selectedItem.image }} style={styles.modalImage} />
              <View style={styles.modalBody}>
                <Text style={[styles.modalCategory, { color: textSub }]}>
                  {selectedItem.category}
                </Text>
                <Text style={[styles.modalTitle, { color: textMain }]}>
                  {selectedItem.name}
                </Text>
                <Text style={styles.modalPrice}>
                  {selectedItem.price.toLocaleString('vi-VN')}đ
                </Text>
                <Text style={[styles.modalDesc, { color: textSub }]}>
                  {selectedItem.desc}
                </Text>

                <View style={styles.modalActions}>
                  <TouchableOpacity
                    onPress={() => {
                      addToCart(selectedItem);
                      setSelectedItem(null);
                    }}
                    style={styles.modalAddBtn}
                  >
                    <Text style={styles.modalAddText}>Thêm vào giỏ</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => setSelectedItem(null)}
                    style={[styles.modalCloseBtn, { backgroundColor: darkMode ? '#334155' : '#e2e8f0' }]}
                  >
                    <Text style={[styles.modalCloseText, { color: textMain }]}>Đóng</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ) : null}
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  container: {
    paddingVertical: 16,
  },
  header: {
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  appTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  meta: {
    marginTop: 3,
    fontSize: 13,
  },
  themeBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
    alignItems: 'center',
  },
  statPill: {
    fontSize: 12,
    fontWeight: '600',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  clearBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    backgroundColor: '#fee2e2',
  },
  clearText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#b91c1c',
  },
  controls: {
    borderRadius: 16,
    padding: 12,
    marginBottom: 14,
  },
  searchRow: {
    flexDirection: 'row',
    gap: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 13,
  },
  sortBtn: {
    backgroundColor: '#0f766e',
    borderRadius: 10,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  sortText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
  chips: {
    marginTop: 10,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
  },
  emptyBox: {
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15,23,42,0.65)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    maxWidth: 420,
    borderRadius: 18,
    overflow: 'hidden',
  },
  modalImage: {
    width: '100%',
    height: 190,
    backgroundColor: '#e5e7eb',
  },
  modalBody: {
    padding: 16,
  },
  modalCategory: {
    fontSize: 12,
    fontWeight: '600',
  },
  modalTitle: {
    marginTop: 2,
    fontSize: 18,
    fontWeight: '700',
  },
  modalPrice: {
    marginTop: 6,
    fontSize: 16,
    fontWeight: '700',
    color: '#0f766e',
  },
  modalDesc: {
    marginTop: 8,
    fontSize: 13,
    lineHeight: 19,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  modalAddBtn: {
    flex: 1,
    backgroundColor: '#0f766e',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  modalAddText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 13,
  },
  modalCloseBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  modalCloseText: {
    fontWeight: '700',
    fontSize: 13,
  },
});