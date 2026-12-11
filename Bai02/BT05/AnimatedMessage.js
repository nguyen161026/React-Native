import React, { useEffect, useRef } from 'react';
import { Text, Animated, StyleSheet } from 'react-native';

export default function AnimatedMessage({ visible, message }) {
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.75)).current;
  const translateYAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 350,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 5,
          useNativeDriver: true,
        }),
        Animated.timing(translateYAnim, {
          toValue: 0,
          duration: 350,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      opacityAnim.setValue(0);
      scaleAnim.setValue(0.75);
      translateYAnim.setValue(20);
    }
  }, [visible, opacityAnim, scaleAnim, translateYAnim]);

  if (!visible) return null;

  return (
    <Animated.View
      style={[
        styles.banner,
        {
          opacity: opacityAnim,
          transform: [
            { scale: scaleAnim },
            { translateY: translateYAnim },
          ],
        },
      ]}
    >
      <Text style={styles.badge}>🎉 HOÀN THÀNH MỤC TIÊU</Text>
      <Text style={styles.text}>{message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  banner: {
    marginTop: 20,
    backgroundColor: '#ECFDF5',
    borderWidth: 1.5,
    borderColor: '#10B981',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  badge: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#047857',
    marginBottom: 4,
  },
  text: {
    fontSize: 15,
    fontWeight: '600',
    color: '#065F46',
    textAlign: 'center',
    lineHeight: 22,
  },
});