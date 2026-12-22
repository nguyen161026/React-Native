import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function ProductCard({
  item,
  cardWidth,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onPress,
  darkMode,
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={() => onPress(item)}
      style={[
        styles.card,
        {
          width: cardWidth,
          backgroundColor: darkMode ? 'rgba(30,41,59,0.92)' : 'rgba(255,255,255,0.96)',
          borderColor: darkMode ? '#334155' : '#e2e8f0',
        },
      ]}
    >
      <View style={styles.imageWrap}>
        <Image source={{ uri: item.image }} style={styles.image} />
        <TouchableOpacity onPress={() => onToggleFavorite(item.id)} style={styles.favBtn}>
          <Text style={styles.favText}>{isFavorite ? '❤️' : '🤍'}</Text>
        </TouchableOpacity>
        {item.tag ? (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{item.tag}</Text>
          </View>
        ) : null}
      </View>

      <View style={styles.body}>
        <Text numberOfLines={1} style={[styles.category, { color: darkMode ? '#94a3b8' : '#64748b' }]}>
          {item.category}
        </Text>
        <Text numberOfLines={1} style={[styles.title, { color: darkMode ? '#f8fafc' : '#0f172a' }]}>
          {item.name}
        </Text>
        <Text numberOfLines={1} style={[styles.price, { color: darkMode ? '#2dd4bf' : '#0f766e' }]}>
          {item.price.toLocaleString('vi-VN')}đ
        </Text>

        <TouchableOpacity
          onPress={() => onAddToCart(item)}
          style={[styles.cartBtn, { backgroundColor: darkMode ? '#0d9488' : '#0f766e' }]}
        >
          <Text numberOfLines={1} style={styles.cartBtnText}>+ Giỏ</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
  },
  imageWrap: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 82,
    backgroundColor: '#e5e7eb',
  },
  favBtn: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: 'rgba(15,23,42,0.55)',
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  favText: {
    fontSize: 10,
  },
  badge: {
    position: 'absolute',
    top: 4,
    left: 4,
    backgroundColor: '#f59e0b',
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 8,
    fontWeight: '700',
    color: '#0f172a',
  },
  body: {
    padding: 6,
  },
  category: {
    fontSize: 9,
    fontWeight: '600',
  },
  title: {
    marginTop: 1,
    fontSize: 11,
    fontWeight: '700',
  },
  price: {
    marginTop: 2,
    fontSize: 11,
    fontWeight: '700',
  },
  cartBtn: {
    marginTop: 6,
    paddingVertical: 5,
    borderRadius: 8,
    alignItems: 'center',
  },
  cartBtnText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '700',
  },
});