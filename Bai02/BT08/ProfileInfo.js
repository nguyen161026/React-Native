import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProfileInfo({ name, className, major, school, location, favCount }) {
  return (
    <View style={styles.card}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>AN</Text>
      </View>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.badge}>Lớp {className} • {major}</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Trường:</Text>
        <Text style={styles.value}>{school}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Nơi ở:</Text>
        <Text style={styles.value}>{location}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Địa điểm yêu thích:</Text>
        <Text style={styles.value}>{favCount} địa điểm</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  avatar: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: '#0F766E',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 10,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F172A',
    textAlign: 'center',
  },
  badge: {
    fontSize: 13,
    color: '#0F766E',
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  label: {
    fontSize: 13,
    color: '#64748B',
  },
  value: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
    maxWidth: '62%',
    textAlign: 'right',
  },
});