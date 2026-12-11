import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function DetailScreen({ route, navigation }) {
  const { item } = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.detailCard}>
        <Text style={styles.badge}>{item.category} • {item.duration}</Text>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.sectionLabel}>Nội dung chi tiết</Text>
        <Text style={styles.summary}>{item.summary}</Text>

        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backBtnText}>← Quay lại danh sách</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    padding: 16,
  },
  detailCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  badge: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#2563EB',
    marginBottom: 8,
  },
  title: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#334155',
    marginTop: 18,
    marginBottom: 6,
  },
  summary: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 22,
  },
  backBtn: {
    marginTop: 26,
    backgroundColor: '#1E3A8A',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  backBtnText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
});