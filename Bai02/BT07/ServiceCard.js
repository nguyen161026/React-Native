import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';

export default function ServiceCard({ service, onPress }) {
  const formattedPrice = service.price.toLocaleString('vi-VN') + 'đ';

  return (
    <Pressable
      onPress={() => onPress(service)}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <Image source={{ uri: service.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {service.title}
        </Text>
        <Text style={styles.meta}>
          ⏱ {service.duration} • 💰 {formattedPrice}
        </Text>
        <Text style={styles.desc} numberOfLines={2}>
          {service.description}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  image: {
    width: 86,
    height: 86,
    borderRadius: 10,
    backgroundColor: '#E2E8F0',
  },
  info: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  title: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  meta: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2563EB',
    marginTop: 4,
  },
  desc: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
    lineHeight: 17,
  },
});