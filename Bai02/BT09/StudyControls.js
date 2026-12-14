import React from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';

export default function StudyControls({
  onPrev,
  onNext,
  onMarkKnown,
  onMarkReview,
  canPrev,
  isLastCard,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.statusRow}>
        <Pressable style={[styles.statusBtn, styles.reviewBtn]} onPress={onMarkReview}>
          <Text style={styles.reviewText}>Cần ôn tập</Text>
        </Pressable>
        <Pressable style={[styles.statusBtn, styles.knownBtn]} onPress={onMarkKnown}>
          <Text style={styles.knownText}>Đã nhớ</Text>
        </Pressable>
      </View>

      <View style={styles.navRow}>
        <Pressable
          style={[styles.navBtn, !canPrev && styles.disabledBtn]}
          onPress={onPrev}
          disabled={!canPrev}
        >
          <Text style={[styles.navText, !canPrev && styles.disabledText]}>← Quay lại</Text>
        </Pressable>

        <Pressable style={[styles.navBtn, styles.primaryNav]} onPress={onNext}>
          <Text style={styles.primaryNavText}>{isLastCard ? 'Hoàn thành →' : 'Tiếp theo →'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%', marginTop: 8 },
  statusRow: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  statusBtn: { flex: 1, paddingVertical: 13, borderRadius: 12, alignItems: 'center' },
  reviewBtn: { backgroundColor: '#FEF3C7', borderWidth: 1, borderColor: '#F59E0B' },
  knownBtn: { backgroundColor: '#DCFCE7', borderWidth: 1, borderColor: '#16A34A' },
  reviewText: { fontWeight: '700', color: '#92400E', fontSize: 15 },
  knownText: { fontWeight: '700', color: '#166534', fontSize: 15 },
  navRow: { flexDirection: 'row', gap: 12 },
  navBtn: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: '#E2E8F0',
  },
  primaryNav: { backgroundColor: '#4F46E5' },
  navText: { fontWeight: '700', color: '#1E293B', fontSize: 15 },
  primaryNavText: { fontWeight: '700', color: '#FFFFFF', fontSize: 15 },
  disabledBtn: { opacity: 0.45 },
  disabledText: { color: '#64748B' },
});