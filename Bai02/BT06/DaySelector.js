import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function DaySelector({ days, selectedDay, onSelectDay }) {
  return (
    <View style={styles.row}>
      {days.map((day) => {
        const isSelected = day.key === selectedDay;
        return (
          <TouchableOpacity
            key={day.key}
            style={[styles.dayItem, isSelected && styles.activeDayItem]}
            activeOpacity={0.8}
            onPress={() => onSelectDay(day.key)}
          >
            <Text style={[styles.shortLabel, isSelected && styles.activeText]}>
              {day.short}
            </Text>
            <Text style={[styles.dateLabel, isSelected && styles.activeSubText]}>
              {day.date}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 14,
  },
  dayItem: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    marginHorizontal: 3,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },
  activeDayItem: {
    backgroundColor: '#1E3A8A',
  },
  shortLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  dateLabel: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 3,
  },
  activeText: {
    color: '#FFFFFF',
  },
  activeSubText: {
    color: '#DBEAFE',
  },
});