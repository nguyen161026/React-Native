import React from 'react';
import { Image, ScrollView, Pressable, Text, View, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { formatVND } from '../data/products';

export default function ProductDetail({ product, onBack, onGoToCart }) {
  const dispatch = useDispatch();

  if (!product) return null;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Pressable onPress={onBack} style={styles.backBtn}>
        <Text style={styles.backText}>← Quay lại danh sách</Text>
      </Pressable>

      <Image source={{ uri: product.image }} style={styles.heroImage} resizeMode="cover" />

      <View style={styles.infoCard}>
        <Text style={[styles.category, { color: product.color }]}>{product.category}</Text>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>{formatVND(product.price)}</Text>
        <Text style={styles.sectionLabel}>Mô tả sản phẩm</Text>
        <Text style={styles.desc}>{product.description}</Text>

        <Pressable style={styles.addBtn} onPress={() => dispatch(addToCart(product))}>
          <Text style={styles.addBtnText}>Thêm vào giỏ hàng</Text>
        </Pressable>

        <Pressable style={styles.cartLinkBtn} onPress={onGoToCart}>
          <Text style={styles.cartLinkText}>Xem giỏ hàng hiện tại →</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  backBtn: { marginBottom: 12 },
  backText: { fontSize: 14, fontWeight: '700', color: '#4F46E5' },
  heroImage: {
    width: '100%',
    height: 210,
    borderRadius: 20,
    marginBottom: 14,
    backgroundColor: '#E2E8F0',
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  category: { fontSize: 12, fontWeight: '800', textTransform: 'uppercase', marginBottom: 4 },
  name: { fontSize: 20, fontWeight: '800', color: '#0F172A' },
  price: { fontSize: 22, fontWeight: '800', color: '#4F46E5', marginVertical: 10 },
  sectionLabel: { fontSize: 13, fontWeight: '700', color: '#475569', marginBottom: 4 },
  desc: { fontSize: 15, lineHeight: 22, color: '#334155', marginBottom: 20 },
  addBtn: {
    backgroundColor: '#4F46E5',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  addBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  cartLinkBtn: {
    backgroundColor: '#EEF2FF',
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
  },
  cartLinkText: { color: '#4338CA', fontWeight: '700', fontSize: 14 },
});