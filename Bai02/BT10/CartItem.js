import React from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { increaseQty, decreaseQty, removeFromCart } from '../store/cartSlice';
import { formatVND } from '../data/products';

export default function CartItem({ item }) {
  const dispatch = useDispatch();
  const { product, quantity } = item;
  const lineTotal = product.price * quantity;

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={{ flex: 1, paddingRight: 8 }}>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.unitPrice}>{formatVND(product.price)} / sản phẩm</Text>
        </View>
        <Pressable onPress={() => dispatch(removeFromCart(product.id))} style={styles.removeBtn}>
          <Text style={styles.removeText}>Xóa</Text>
        </Pressable>
      </View>

      <View style={styles.bottomRow}>
        <View style={styles.qtyBox}>
          <Pressable style={styles.qtyBtn} onPress={() => dispatch(decreaseQty(product.id))}>
            <Text style={styles.qtyBtnText}>-</Text>
          </Pressable>
          <Text style={styles.qtyValue}>{quantity}</Text>
          <Pressable style={styles.qtyBtn} onPress={() => dispatch(increaseQty(product.id))}>
            <Text style={styles.qtyBtnText}>+</Text>
          </Pressable>
        </View>
        <Text style={styles.lineTotal}>{formatVND(lineTotal)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  name: { fontSize: 15, fontWeight: '700', color: '#0F172A' },
  unitPrice: { fontSize: 13, color: '#64748B', marginTop: 2 },
  removeBtn: { backgroundColor: '#FEE2E2', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  removeText: { color: '#DC2626', fontWeight: '700', fontSize: 12 },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  qtyBox: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  qtyBtn: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyBtnText: { fontSize: 16, fontWeight: '800', color: '#0F172A' },
  qtyValue: { fontSize: 15, fontWeight: '800', color: '#0F172A', minWidth: 20, textAlign: 'center' },
  lineTotal: { fontSize: 15, fontWeight: '800', color: '#4F46E5' },
});