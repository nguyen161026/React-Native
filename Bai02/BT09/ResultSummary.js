import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, Text, View, StyleSheet } from 'react-native';

export default function ResultSummary({ deckTitle, total, knownCount, reviewCount, onRestart, onChooseDeck }) {
  const badgeScale = useRef(new Animated.Value(0.3)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(badgeScale, {
        toValue: 1,
        friction: 5,
        tension: 60,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 450,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View style={[styles.card, { opacity: fadeAnim }]}>
      <Animated.View style={[styles.badgeCircle, { transform: [{ scale: badgeScale }] }]}>
        <Text style={styles.badgeIcon}>✓</Text>
      </Animated.View>

      <Text style={styles.heading}>Hoàn thành bộ từ!</Text>
      <Text style={styles.subtitle}>{deckTitle} · Đã học {total}/{total} thẻ</Text>

      <View style={styles.statsRow}>
        <View style={[styles.statBox, styles.knownBox]}>
          <Text style={styles.knownNum}>{knownCount}</Text>
          <Text style={styles.statLabel}>Đã nhớ</Text>
        </View>
        <View style={[styles.statBox, styles.reviewBox]}>
          <Text style={styles.reviewNum}>{reviewCount}</Text>
          <Text style={styles.statLabel}>Cần ôn tập</Text>
        </View>
      </View>

      <Pressable style={styles.primaryBtn} onPress={onRestart}>
        <Text style={styles.primaryBtnText}>Học lại bộ từ này</Text>
      </Pressable>

      <Pressable style={styles.secondaryBtn} onPress={onChooseDeck}>
        <Text style={styles.secondaryBtnText}>Chọn bộ từ vựng khác</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 24,
    alignItems: 'center',
    width: '100%',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },
  badgeCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#16A34A',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  badgeIcon: { fontSize: 34, color: '#FFFFFF', fontWeight: '800' },
  heading: { fontSize: 24, fontWeight: '800', color: '#0F172A', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#64748B', marginBottom: 20 },
  statsRow: { flexDirection: 'row', gap: 12, width: '100%', marginBottom: 20 },
  statBox: { flex: 1, padding: 14, borderRadius: 14, alignItems: 'center' },
  knownBox: { backgroundColor: '#F0FDF4' },
  reviewBox: { backgroundColor: '#FFFBEB' },
  knownNum: { fontSize: 24, fontWeight: '800', color: '#15803D' },
  reviewNum: { fontSize: 24, fontWeight: '800', color: '#B45309' },
  statLabel: { fontSize: 13, fontWeight: '600', color: '#475569', marginTop: 2 },
  primaryBtn: {
    width: '100%',
    backgroundColor: '#4F46E5',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  primaryBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  secondaryBtn: {
    width: '100%',
    backgroundColor: '#F1F5F9',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  secondaryBtnText: { color: '#1E293B', fontWeight: '700', fontSize: 15 },
});