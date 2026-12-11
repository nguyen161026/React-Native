import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header({ studentName, className, major, school }) {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View>
          <Text style={styles.greeting}>Xin chào, 👋</Text>
          <Text style={styles.name}>{studentName}</Text>
        </View>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>AN</Text>
        </View>
      </View>
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>Lớp: {className} • Ngành: {major}</Text>
        <Text style={styles.schoolText}>{school}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1E3A8A',
    padding: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    color: '#BFDBFE',
    fontSize: 14,
  },
  name: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 2,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  avatarText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  infoBox: {
    marginTop: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    padding: 10,
    borderRadius: 12,
  },
  infoText: {
    color: '#EFF6FF',
    fontSize: 13,
    fontWeight: '600',
  },
  schoolText: {
    color: '#DBEAFE',
    fontSize: 12,
    marginTop: 2,
  },
});