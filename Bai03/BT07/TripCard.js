import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../styles/theme';
import { formatDuration } from '../utils/geoUtils';

export default function TripCard({ trip, onCopy, onDelete }) {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.title} numberOfLines={1}>
          {trip.title}
        </Text>
        <Text style={styles.distance}>{Number(trip.distanceKm || 0).toFixed(2)} km</Text>
      </View>

      <Text style={styles.meta}>
        {trip.startTime} → {trip.endTime} · Thời gian: {formatDuration(trip.durationSec)}
      </Text>
      <Text style={styles.meta}>
        Số điểm GPS: {trip.pointsCount ?? 0} · Độ chính xác TB: ±{trip.avgAccuracy ?? 0} m
      </Text>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.copyBtn} onPress={() => onCopy(trip)}>
          <Text style={styles.copyText}>Sao chép chia sẻ</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.deleteBtn} onPress={() => onDelete(trip.id)}>
          <Text style={styles.deleteText}>Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.glass,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    flex: 1,
    marginRight: 8,
  },
  distance: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.primary,
  },
  meta: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 10,
  },
  copyBtn: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
  },
  copyText: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 13,
  },
  deleteBtn: {
    backgroundColor: COLORS.dangerSoft,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
  },
  deleteText: {
    color: COLORS.danger,
    fontWeight: '700',
    fontSize: 13,
  },
});