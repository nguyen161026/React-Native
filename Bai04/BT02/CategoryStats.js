import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { CATEGORIES } from '../storage/notesStorage';

export default function CategoryStats({ counts, total, selected, onSelect }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.row}>
      {CATEGORIES.map((cat) => {
        const active = selected === cat;
        const value = cat === 'Tất cả' ? total : counts[cat] || 0;
        return (
          <TouchableOpacity
            key={cat}
            style={[styles.chip, active && styles.chipActive]}
            onPress={() => onSelect(cat)}
          >
            <Text style={[styles.label, active && styles.labelActive]}>
              {cat} ({value})
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { marginBottom: 12, maxHeight: 40 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.75)',
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.08)',
  },
  chipActive: { backgroundColor: '#0f766e', borderColor: '#0f766e' },
  label: { fontSize: 13, color: '#0f172a', fontWeight: '600' },
  labelActive: { color: '#ffffff' },
});