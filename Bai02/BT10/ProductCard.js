import React from 'react';
import { Image, Pressable, Text, View, StyleSheet } from 'react-native';
import { formatVND } from '../data/products';

export default function ProductCard({ product, onPressDetail, onAddToCart }) {
  return (
    <Pressable onPress={() => onPressDetail(product)} style={styles.card}>
      <View style={styles.imageWrapper}>
        <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />
        <Text style={styles.categoryTag}>{product.category}</Text>
        {product.badge ? (
          <View style={[styles.badge, { backgroundColor: product.color }]}>
            <Text style={styles.badgeText}>{product.badge}</Text>
          </View>
        ) : null}
      </View>

      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={styles.price}>{formatVND(product.price)}</Text>

      <View style={styles.actions}>
        <Pressable style={styles.detailBtn} onPress={() => onPressDetail(product)}>
          <Text style={styles.detailText}>Chi tiết</Text>
        </Pressable>
        <Pressable style={styles.addBtn} onPress={() => onAddToCart(product)}>
          <Text style={styles.addText}>+ Thêm</Text>
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48.5%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  imageWrapper: {
    height: 110,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#F1F5F9',
    marginBottom: 10,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  categoryTag: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: 'rgba(15, 23, 42, 0.72)',
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 999,
  },
  badge: {
    position: 'absolute',
    bottom: 6,
    left: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  badgeText: { color: '#FFFFFF', fontSize: 10, fontWeight: '800' },
  name: { fontSize: 14, fontWeight: '700', color: '#0F172A', minHeight: 38 },
  price: { fontSize: 15, fontWeight: '800', color: '#4F46E5', marginVertical: 8 },
  actions: { flexDirection: 'row', gap: 6 },
  detailBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
  },
  detailText: { fontSize: 12, fontWeight: '700', color: '#334155' },
  addBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
  },
  addText: { fontSize: 12, fontWeight: '700', color: '#FFFFFF' },
});