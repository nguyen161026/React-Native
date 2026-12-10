import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from '../styles';

export default function PlaceCard({ item, isFavorite, onToggleFav, onSelectPlace }) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onSelectPlace(item)}
      activeOpacity={0.9}
    >
      <View style={styles.cardTop}>
        <View style={styles.tagPill}>
          <Text style={styles.tagText}>{item.tag}</Text>
        </View>
        <Text style={styles.ratingText}>★ {item.rating}</Text>
      </View>

      <Text style={styles.cardTitle}>{item.name}</Text>
      <Text style={styles.cardDesc} numberOfLines={2}>
        {item.desc}
      </Text>

      <View style={styles.cardFooter}>
        <Text style={styles.categoryLabel}>{item.category}</Text>
        <TouchableOpacity
          onPress={() => onToggleFav(item.id)}
          style={[styles.favBtn, isFavorite && styles.favBtnActive]}
          activeOpacity={0.8}
        >
          <Text style={[styles.favBtnText, isFavorite && styles.favBtnTextActive]}>
            {isFavorite ? 'Đã lưu ♥' : 'Lưu lại ♡'}
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}