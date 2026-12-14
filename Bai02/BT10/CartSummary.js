import React from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { selectTotalQuantity, selectTotalPrice } from '../store/cartSlice';
import { formatVND } from '../data/products';

export default function CartSummary({ onCheckout }) {
  const totalQuantity = useSelector(selectTotalQuantity);
  const totalPrice = useSelector(selectTotalPrice);

  if (totalQuantity === 0) return null;

  return (
    <View style={styles.box}>
      <View style={styles.row}>
        <Text style={styles.label}>Tổng số lượng:</Text>
        <Text style={styles.value}>{totalQuantity} sản phẩm</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Tổng tiền:</Text>
        <Text style={styles.totalPrice}>{formatVND(totalPrice)}</Text>
      </View>
      <Pressable style={styles.checkoutBtn} onPress={onCheckout}>
        <Text style={styles.checkoutText}>Thanh toán ngay</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: { fontSize: 14, color: '#475569', fontWeight: '600' },
  value: { fontSize: 15, color: '#0F172A', fontWeight: '700' },
  totalPrice: { fontSize: 19, color: '#4F46E5', fontWeight: '800' },
  checkoutBtn: {
    backgroundColor: '#16A34A',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 6,
  },
  checkoutText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
});