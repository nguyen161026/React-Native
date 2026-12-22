import React, { useRef } from 'react';
import { View, Text, TouchableOpacity, Animated, PanResponder, StyleSheet } from 'react-native';

const SWIPE_THRESHOLD = 90;

export default function NoteCard({ note, onEdit, onDelete, onToggleImportant }) {
  const translateX = useRef(new Animated.Value(0)).current;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) =>
        Math.abs(gesture.dx) > 12 && Math.abs(gesture.dx) > Math.abs(gesture.dy),
      onPanResponderMove: (_, gesture) => {
        translateX.setValue(gesture.dx);
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx < -SWIPE_THRESHOLD) {
          Animated.spring(translateX, { toValue: 0, useNativeDriver: true }).start();
          onDelete(note);
        } else if (gesture.dx > SWIPE_THRESHOLD) {
          Animated.spring(translateX, { toValue: 0, useNativeDriver: true }).start();
          onToggleImportant(note.id);
        } else {
          Animated.spring(translateX, { toValue: 0, useNativeDriver: true }).start();
        }
      },
    })
  ).current;

  return (
    <View style={styles.wrapper}>
      <View style={styles.actionLeft}>
        <Text style={styles.actionText}>Quan trọng</Text>
      </View>
      <View style={styles.actionRight}>
        <Text style={styles.actionText}>Xóa</Text>
      </View>
      <Animated.View
        style={[styles.card, { transform: [{ translateX }] }]}
        {...panResponder.panHandlers}
      >
        <TouchableOpacity onPress={() => onEdit(note)} activeOpacity={0.85}>
          <View style={styles.header}>
            <Text style={styles.title} numberOfLines={1}>
              {note.important ? '★ ' : ''}
              {note.title || 'Không tiêu đề'}
            </Text>
            <Text style={styles.badge}>{note.category}</Text>
          </View>
          <Text style={styles.content} numberOfLines={2}>
            {note.content}
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 12, borderRadius: 16, overflow: 'hidden', position: 'relative' },
  actionLeft: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 110,
    backgroundColor: '#d99b26',
    justifyContent: 'center',
    paddingLeft: 18,
  },
  actionRight: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 110,
    backgroundColor: '#d9483b',
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: 22,
  },
  actionText: { color: '#fff', fontWeight: '700' },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.78)',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
  },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  title: { fontSize: 16, fontWeight: '700', color: '#1b2621', flex: 1, marginRight: 8 },
  badge: {
    fontSize: 12,
    color: '#2d5a47',
    backgroundColor: 'rgba(45, 90, 71, 0.14)',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  content: { fontSize: 14, color: '#394640', lineHeight: 20 },
});