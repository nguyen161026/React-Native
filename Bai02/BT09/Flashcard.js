import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, Text, View, StyleSheet } from 'react-native';

export default function Flashcard({ card, isFlipped, onFlip, status }) {
  const flipAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(flipAnim, {
      toValue: isFlipped ? 180 : 0,
      friction: 8,
      tension: 45,
      useNativeDriver: true,
    }).start();
  }, [isFlipped, card.id]);

  const frontRotate = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  const backRotate = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  const frontOpacity = flipAnim.interpolate({
    inputRange: [89, 90],
    outputRange: [1, 0],
  });

  const backOpacity = flipAnim.interpolate({
    inputRange: [89, 90],
    outputRange: [0, 1],
  });

  return (
    <Pressable onPress={onFlip} style={styles.wrapper}>
      <Animated.View
        style={[
          styles.face,
          styles.front,
          { opacity: frontOpacity, transform: [{ perspective: 1000 }, { rotateY: frontRotate }] },
        ]}
      >
        <View style={styles.topRow}>
          <Text style={styles.tag}>ENGLISH</Text>
          {status && (
            <Text style={[styles.statusTag, status === 'known' ? styles.knownTag : styles.reviewTag]}>
              {status === 'known' ? 'Đã nhớ' : 'Cần ôn tập'}
            </Text>
          )}
        </View>
        <Text style={styles.wordEn}>{card.en}</Text>
        <Text style={styles.phonetic}>{card.phonetic}</Text>
        <Text style={styles.hint}>Nhấn vào thẻ để xem nghĩa tiếng Việt</Text>
      </Animated.View>

      <Animated.View
        style={[
          styles.face,
          styles.back,
          { opacity: backOpacity, transform: [{ perspective: 1000 }, { rotateY: backRotate }] },
        ]}
      >
        <Text style={[styles.tag, styles.backTag]}>TIẾNG VIỆT</Text>
        <Text style={styles.wordVi}>{card.vi}</Text>
        <Text style={styles.example}>"{card.example}"</Text>
        <Text style={styles.hint}>Nhấn để quay lại mặt trước</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: { width: '100%', height: 270, marginVertical: 12 },
  face: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 22,
    padding: 22,
    justifyContent: 'space-between',
    backfaceVisibility: 'hidden',
    elevation: 4,
    shadowColor: '#0F172A',
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },
  front: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E2E8F0' },
  back: { backgroundColor: '#1E293B' },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  tag: { fontSize: 12, fontWeight: '800', letterSpacing: 1, color: '#4F46E5' },
  backTag: { color: '#38BDF8' },
  statusTag: { fontSize: 12, fontWeight: '700', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 999 },
  knownTag: { backgroundColor: '#DCFCE7', color: '#15803D' },
  reviewTag: { backgroundColor: '#FEF3C7', color: '#B45309' },
  wordEn: { fontSize: 32, fontWeight: '800', color: '#0F172A', textAlign: 'center' },
  phonetic: { fontSize: 16, color: '#64748B', textAlign: 'center', marginTop: -12 },
  wordVi: { fontSize: 28, fontWeight: '800', color: '#FFFFFF', textAlign: 'center' },
  example: { fontSize: 15, fontStyle: 'italic', color: '#CBD5E1', textAlign: 'center' },
  hint: { fontSize: 12, color: '#94A3B8', textAlign: 'center' },
});