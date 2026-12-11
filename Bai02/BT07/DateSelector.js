import React from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';

export default function DateSelector({ dates, selectedDate, onSelectDate }) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>Chọn ngày hẹn</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {dates.map((d) => {
          const active = d === selectedDate;
          return (
            <Pressable
              key={d}
              onPress={() => onSelectDate(d)}
              style={[styles.chip, active && styles.activeChip]}
            >
              <Text style={[styles.chipText, active && styles.activeChipText]}>
                {d}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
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
  chip: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginRight: 8,
  },
  activeChip: {
    backgroundColor: '#1E3A8A',
    borderColor: '#1E3A8A',
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
  },
  activeChipText: {
    color: '#FFFFFF',
  },
});