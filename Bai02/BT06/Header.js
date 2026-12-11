import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header({ appName, studentName, className }) {
  return (
    <View style={styles.container}>
      <Text style={styles.appTitle}>{appName}</Text>
      <Text style={styles.studentText}>
        Sinh viên: {studentName} • Lớp {className}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1E3A8A',
    paddingVertical: 18,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  appTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
  studentText: {
    color: '#BFDBFE',
    fontSize: 13,
    marginTop: 4,
  },
});