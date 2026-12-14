import React, { useEffect, useRef } from 'react';
import { Animated, Text, View, StyleSheet } from 'react-native';

export default function ProgressBar({ currentIndex, total }) {
  const widthAnim = useRef(new Animated.Value(0)).current;
  const displayIndex = Math.min(currentIndex + 1, total);
  const ratio = total > 0 ? displayIndex / total : 0;

  useEffect(() => {
    Animated.timing(widthAnim, {
      toValue: ratio * 100,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [ratio]);

  const animatedWidth = widthAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>Tiến độ học tập</Text>
        <Text style={styles.counter}>{displayIndex}/{total} thẻ</Text>
      </View>
      <View style={styles.track}>
        <Animated.View style={[styles.fill, { width: animatedWidth }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%', marginBottom: 8 },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  label: { fontSize: 13, fontWeight: '600', color: '#475569' },
  counter: { fontSize: 13, fontWeight: '700', color: '#0F172A' },
  track: { height: 10, backgroundColor: '#E2E8F0', borderRadius: 999, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: '#4F46E5', borderRadius: 999 },
});