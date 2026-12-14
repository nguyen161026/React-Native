import React, { useRef } from 'react';
import { Animated, Pressable, Text, View, StyleSheet } from 'react-native';

export default function DeckCard({ deck, onPress }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[styles.card, { borderLeftColor: deck.accent }]}
      >
        <View style={styles.row}>
          <Text style={styles.title}>{deck.title}</Text>
          <Text style={[styles.badge, { color: deck.accent, backgroundColor: `${deck.accent}18` }]}>
            {deck.level}
          </Text>
        </View>
        <Text style={styles.meta}>{deck.cards.length} thẻ từ vựng</Text>
        <Text style={styles.action}>Bắt đầu học →</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
    borderLeftWidth: 5,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  title: { fontSize: 18, fontWeight: '700', color: '#0F172A' },
  badge: { fontSize: 12, fontWeight: '600', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  meta: { fontSize: 14, color: '#64748B', marginBottom: 10 },
  action: { fontSize: 14, fontWeight: '700', color: '#334155' },
});