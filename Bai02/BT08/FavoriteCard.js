import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function DestinationCard({ item, isFavorite, onPress, onToggleFavorite }) {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() => onPress(item)}
    >
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.body}>
        <View style={styles.topRow}>
          <Text style={styles.category}>{item.category}</Text>
          <TouchableOpacity onPress={() => onToggleFavorite(item.id)}>
            <Text style={styles.heart}>{isFavorite ? '❤️' : '🤍'}</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.location}>📍 {item.location}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  image: {
    width: '100%',
    height: 165,
    backgroundColor: '#E2E8F0',
  },
  body: {
    padding: 14,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  category: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#0F766E',
  },
  heart: {
    fontSize: 18,
  },
  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  location: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
  },
});