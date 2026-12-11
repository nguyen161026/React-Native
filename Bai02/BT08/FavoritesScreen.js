import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import TravelHeader from '../components/TravelHeader';
import FavoriteCard from '../components/FavoriteCard';

export default function FavoritesScreen({ navigation, destinations, favorites, onToggleFavorite }) {
  const favItems = destinations.filter((d) => favorites.includes(d.id));

  return (
    <View style={styles.container}>
      <TravelHeader
        title="Danh sách yêu thích"
        subtitle={`${favItems.length} địa điểm đã lưu`}
        onOpenDrawer={() => navigation.openDrawer()}
      />

      {favItems.length > 0 ? (
        <FlatList
          data={favItems}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <FavoriteCard
              item={item}
              onPress={(dest) => navigation.navigate('Detail', { destination: dest })}
              onRemove={onToggleFavorite}
            />
          )}
        />
      ) : (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🧳</Text>
          <Text style={styles.emptyTitle}>Chưa có địa điểm yêu thích</Text>
          <Text style={styles.emptySub}>
            Nhấn biểu tượng trái tim ở trang chủ để lưu địa điểm bạn muốn đi.
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9' },
  list: { padding: 16 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  emptyIcon: { fontSize: 36, marginBottom: 8 },
  emptyTitle: { fontSize: 16, fontWeight: 'bold', color: '#0F172A' },
  emptySub: { fontSize: 13, color: '#64748B', textAlign: 'center', marginTop: 6 },
});