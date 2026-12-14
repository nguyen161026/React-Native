import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  Pressable,
  Text,
  View,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store } from './store/store';
import {
  addToCart,
  clearCart,
  selectCartItems,
  selectTotalPrice,
  selectTotalQuantity,
} from './store/cartSlice';
import { PRODUCTS, formatVND } from './data/products';
import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import CartItem from './components/CartItem';
import CartBadge from './components/CartBadge';
import CartSummary from './components/CartSummary';

function ShoppingContent() {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const totalQuantity = useSelector(selectTotalQuantity);
  const totalPrice = useSelector(selectTotalPrice);

  // screen: 'list' | 'detail' | 'cart' | 'checkout' | 'success'
  const [screen, setScreen] = useState('list');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [orderSummary, setOrderSummary] = useState(null);

  const handleOpenDetail = (product) => {
    setSelectedProduct(product);
    setScreen('detail');
  };

  const handleConfirmOrder = () => {
    setOrderSummary({
      code: `DH${Math.floor(100000 + Math.random() * 900000)}`,
      quantity: totalQuantity,
      total: totalPrice,
    });
    dispatch(clearCart());
    setScreen('success');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>ShoppingApp</Text>
          <Text style={styles.subBrand}>Giỏ hàng mini với Redux</Text>
        </View>
        <CartBadge onPress={() => setScreen('cart')} />
      </View>

      {screen === 'list' && (
        <ScrollView contentContainerStyle={styles.listContent}>
          <View style={styles.grid}>
            {PRODUCTS.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onPressDetail={handleOpenDetail}
                onAddToCart={(p) => dispatch(addToCart(p))}
              />
            ))}
          </View>
        </ScrollView>
      )}

      {screen === 'detail' && (
        <ProductDetail
          product={selectedProduct}
          onBack={() => setScreen('list')}
          onGoToCart={() => setScreen('cart')}
        />
      )}

      {screen === 'cart' && (
        <ScrollView contentContainerStyle={styles.listContent}>
          <Pressable onPress={() => setScreen('list')} style={styles.backLink}>
            <Text style={styles.backText}>← Tiếp tục mua sắm</Text>
          </Pressable>
          <Text style={styles.pageTitle}>Giỏ hàng của bạn</Text>

          {cartItems.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>Giỏ hàng đang trống.</Text>
              <Pressable style={styles.shopBtn} onPress={() => setScreen('list')}>
                <Text style={styles.shopBtnText}>Khám phá sản phẩm</Text>
              </Pressable>
            </View>
          ) : (
            <>
              {cartItems.map((item) => (
                <CartItem key={item.product.id} item={item} />
              ))}
              <CartSummary onCheckout={() => setScreen('checkout')} />
            </>
          )}
        </ScrollView>
      )}

      {screen === 'checkout' && (
        <ScrollView contentContainerStyle={styles.listContent}>
          <Pressable onPress={() => setScreen('cart')} style={styles.backLink}>
            <Text style={styles.backText}>← Quay lại giỏ hàng</Text>
          </Pressable>
          <Text style={styles.pageTitle}>Thanh toán giả lập</Text>

          <View style={styles.checkoutCard}>
            <Text style={styles.checkoutRow}>
              Người nhận: <Text style={styles.bold}>A Nguyên (CD_CNTT18B)</Text>
            </Text>
            <Text style={styles.checkoutRow}>
              Địa chỉ: <Text style={styles.bold}>Nha Trang, Khánh Hòa</Text>
            </Text>
            <Text style={styles.checkoutRow}>
              Số lượng sản phẩm: <Text style={styles.bold}>{totalQuantity}</Text>
            </Text>
            <Text style={styles.checkoutRow}>
              Tổng thanh toán: <Text style={styles.highlight}>{formatVND(totalPrice)}</Text>
            </Text>

            <Pressable style={styles.confirmBtn} onPress={handleConfirmOrder}>
              <Text style={styles.confirmText}>Xác nhận đặt hàng</Text>
            </Pressable>
          </View>
        </ScrollView>
      )}

      {screen === 'success' && (
        <View style={styles.successWrapper}>
          <View style={styles.successCard}>
            <View style={styles.checkCircle}>
              <Text style={styles.checkMark}>✓</Text>
            </View>
            <Text style={styles.successTitle}>Đặt hàng thành công!</Text>
            <Text style={styles.successSub}>
              Mã đơn: <Text style={styles.bold}>{orderSummary?.code}</Text>
            </Text>
            <Text style={styles.successDetail}>
              {orderSummary?.quantity} sản phẩm · {formatVND(orderSummary?.total)}
            </Text>
            <Pressable style={styles.shopBtn} onPress={() => setScreen('list')}>
              <Text style={styles.shopBtnText}>Về trang sản phẩm</Text>
            </Pressable>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <ShoppingContent />
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  brand: { fontSize: 20, fontWeight: '800', color: '#0F172A' },
  subBrand: { fontSize: 12, color: '#64748B' },
  listContent: { padding: 14 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  backLink: { marginBottom: 10 },
  backText: { fontSize: 14, fontWeight: '700', color: '#4F46E5' },
  pageTitle: { fontSize: 20, fontWeight: '800', color: '#0F172A', marginBottom: 12 },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  emptyText: { fontSize: 15, color: '#64748B', marginBottom: 14 },
  shopBtn: { backgroundColor: '#4F46E5', paddingHorizontal: 18, paddingVertical: 12, borderRadius: 10 },
  shopBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  checkoutCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 10,
  },
  checkoutRow: { fontSize: 15, color: '#334155' },
  bold: { fontWeight: '700', color: '#0F172A' },
  highlight: { fontWeight: '800', color: '#4F46E5', fontSize: 17 },
  confirmBtn: {
    backgroundColor: '#16A34A',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  confirmText: { color: '#FFFFFF', fontWeight: '800', fontSize: 15 },
  successWrapper: { flex: 1, justifyContent: 'center', padding: 20 },
  successCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  checkCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#16A34A',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  checkMark: { color: '#FFFFFF', fontSize: 32, fontWeight: '800' },
  successTitle: { fontSize: 22, fontWeight: '800', color: '#0F172A', marginBottom: 6 },
  successSub: { fontSize: 14, color: '#475569', marginBottom: 4 },
  successDetail: { fontSize: 15, fontWeight: '700', color: '#4F46E5', marginBottom: 20 },
});