import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from '../styles';

export default function HeaderBar({ totalFavorites, onOpenInfo }) {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.subTitle}>KHÁM PHÁ KHÁNH HÒA</Text>
        <Text style={styles.mainTitle}>Nha Trang Guide</Text>
      </View>
      <TouchableOpacity style={styles.badgeBtn} onPress={onOpenInfo} activeOpacity={0.8}>
        <Text style={styles.badgeText}>♥ {totalFavorites} đã lưu</Text>
      </TouchableOpacity>
    </View>
  );
}