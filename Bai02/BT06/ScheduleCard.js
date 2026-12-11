import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ScheduleCard({ item }) {
  return (
    <View style={[styles.card, { borderLeftColor: item.color }]}>
      <View style={styles.topRow}>
        <View style={[styles.colorBadge, { backgroundColor: item.color }]}>
          <Text style={styles.badgeText}>{item.time}</Text>
        </View>
        <Text style={[styles.roomText, { color: item.color }]}>
          Phòng: {item.room}
        </Text>
      </View>

      <Text style={styles.subject}>{item.subject}</Text>
      <Text style={styles.lecturer}>Giảng viên: {item.lecturer}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 15,
    marginBottom: 12,
    borderLeftWidth: 6,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  colorBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  roomText: {
    fontSize: 13,
    fontWeight: 'bold',
  },
  subject: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  lecturer: {
    fontSize: 13,
    color: '#475569',
    marginTop: 5,
  },
});