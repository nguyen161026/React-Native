import React from 'react';
import { View, Text, Image, Pressable, ScrollView, StyleSheet } from 'react-native';

export default function ServiceDetailScreen({ route, navigation }) {
  const { service } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: service.image }} style={styles.image} />

      <View style={styles.card}>
        <Text style={styles.title}>{service.title}</Text>
        <Text style={styles.meta}>
          ⏱ Thời lượng: {service.duration}  •  💰 Giá: {service.price.toLocaleString('vi-VN')}đ
        </Text>

        <Text style={styles.heading}>Mô tả dịch vụ</Text>
        <Text style={styles.desc}>{service.description}</Text>

        <Pressable
          style={styles.bookBtn}
          onPress={() => navigation.navigate('Booking', { service })}
        >
          <Text style={styles.bookBtnText}>Đặt lịch dịch vụ này →</Text>
        </Pressable>

        <Pressable
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backBtnText}>← Quay lại danh sách</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  image: {
    width: '100%',
    height: 210,
    backgroundColor: '#CBD5E1',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    marginTop: -16,
    padding: 20,
  },
  title: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  meta: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2563EB',
    marginTop: 8,
  },
  heading: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0F172A',
    marginTop: 18,
    marginBottom: 6,
  },
  desc: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 21,
  },
  bookBtn: {
    marginTop: 24,
    backgroundColor: '#1E3A8A',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  bookBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  backBtn: {
    marginTop: 10,
    backgroundColor: '#E2E8F0',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  backBtnText: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '600',
  },
});