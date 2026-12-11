import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.heroCard}>
        <Text style={styles.badge}>MultiScreenApp</Text>
        <Text style={styles.greeting}>Xin chào, A Nguyên 👋</Text>
        <Text style={styles.meta}>Lớp CD_CNTT18B • Công nghệ thông tin</Text>
        <Text style={styles.desc}>
          Khám phá danh sách khóa học và tài liệu học tập, chạm vào từng mục để xem chi tiết.
        </Text>

        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => navigation.navigate('ListTab')}
        >
          <Text style={styles.primaryBtnText}>Xem danh sách ngay →</Text>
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
    justifyContent: 'center',
  },
  heroCard: {
    backgroundColor: '#1E3A8A',
    borderRadius: 20,
    padding: 22,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#3B82F6',
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 12,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  meta: {
    fontSize: 13,
    color: '#BFDBFE',
    marginTop: 4,
  },
  desc: {
    fontSize: 14,
    color: '#E2E8F0',
    marginTop: 12,
    lineHeight: 20,
  },
  primaryBtn: {
    marginTop: 20,
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#1E3A8A',
    fontWeight: 'bold',
    fontSize: 15,
  },
});