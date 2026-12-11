import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';

export default function DetailScreen({ route, navigation, favorites, onToggleFavorite }) {
  const { destination } = route.params;
  const isFav = favorites.includes(destination.id);

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: destination.image }} style={styles.image} />
      <View style={styles.card}>
        <Text style={styles.category}>{destination.category} • 📍 {destination.location}</Text>
        <Text style={styles.title}>{destination.name}</Text>
        <Text style={styles.desc}>{destination.description}</Text>

        <TouchableOpacity
          style={styles.favBtn}
          onPress={() => onToggleFavorite(destination.id)}
        >
          <Text style={styles.favText}>
            {isFav ? '❤️ Đã lưu vào yêu thích' : '🤍 Thêm vào yêu thích'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>← Quay lại</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9' },
  image: { width: '100%', height: 230, backgroundColor: '#CBD5E1' },
  card: { backgroundColor: '#FFFFFF', borderTopLeftRadius: 22, borderTopRightRadius: 22, marginTop: -16, padding: 20 },
  category: { fontSize: 13, fontWeight: 'bold', color: '#0F766E' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#0F172A', marginTop: 6 },
  desc: { fontSize: 14, color: '#475569', marginTop: 12, lineHeight: 22 },
  favBtn: { marginTop: 22, backgroundColor: '#0F766E', paddingVertical: 13, borderRadius: 12, alignItems: 'center' },
  favText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 15 },
  backBtn: { marginTop: 10, backgroundColor: '#E2E8F0', paddingVertical: 12, borderRadius: 12, alignItems: 'center' },
  backText: { color: '#0F172A', fontWeight: '600', fontSize: 14 },
});