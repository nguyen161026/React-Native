import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function TimeSlot({ slots, selectedSlot, onSelectSlot }) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>Chọn khung giờ</Text>
      <View style={styles.grid}>
        {slots.map((slot) => {
          const active = slot === selectedSlot;
          return (
            <Pressable
              key={slot}
              onPress={() => onSelectSlot(slot)}
              style={[styles.slotBtn, active && styles.activeSlot]}
            >
              <Text style={[styles.slotText, active && styles.activeSlotText]}>
                {slot}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  slotBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingVertical: 9,
    paddingHorizontal: 14,
  },
  activeSlot: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  slotText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
  },
  activeSlotText: {
    color: '#FFFFFF',
  },
});