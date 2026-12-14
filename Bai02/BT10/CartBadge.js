import React from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { selectTotalQuantity } from '../store/cartSlice';

export default function CartBadge({ onPress }) {
  const totalQuantity = useSelector(selectTotalQuantity);

  return (
    <Pressable onPress={onPress} style={styles.button}>
      <Text style={styles.icon}>🛒</Text>
      <Text style={styles.label}>Giỏ hàng</Text>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{totalQuantity}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 6,
  },
  icon: { fontSize: 16 },
  label: { fontSize: 14, fontWeight: '700', color: '#0F172A' },
  badge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  badgeText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' },
});