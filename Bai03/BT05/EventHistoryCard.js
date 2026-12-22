import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function EventHistoryCard({ events }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Lịch sử 5 sự kiện gần nhất</Text>

      {events.length === 0 ? (
        <Text style={styles.empty}>Chưa có sự kiện nào được ghi nhận.</Text>
      ) : (
        events.map((event) => (
          <View key={event.id} style={styles.item}>
            <View style={styles.rowTop}>
              <Text style={styles.type}>{event.label}</Text>
              <Text style={styles.time}>{event.time}</Text>
            </View>
            <Text style={styles.detail}>{event.detail}</Text>
          </View>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 10,
  },
  empty: {
    fontSize: 13,
    color: '#64748b',
  },
  item: {
    paddingVertical: 9,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  rowTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  type: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0f172a',
  },
  time: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0f766e',
  },
  detail: {
    marginTop: 2,
    fontSize: 12,
    color: '#475569',
  },
});