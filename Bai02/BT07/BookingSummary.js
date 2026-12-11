import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function BookingSummary({ service, customerName, date, time }) {
  return (
    <View style={styles.box}>
      <Text style={styles.heading}>Thông tin đặt lịch</Text>

      <View style={styles.row}>
        <Text style={styles.key}>Khách hàng:</Text>
        <Text style={styles.val}>{customerName}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.key}>Dịch vụ:</Text>
        <Text style={styles.val}>{service.title}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.key}>Thời lượng:</Text>
        <Text style={styles.val}>{service.duration}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.key}>Ngày hẹn:</Text>
        <Text style={styles.val}>{date}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.key}>Giờ hẹn:</Text>
        <Text style={styles.val}>{time}</Text>
      </View>

      <View style={[styles.row, styles.totalRow]}>
        <Text style={styles.totalKey}>Tổng chi phí:</Text>
        <Text style={styles.totalVal}>
          {service.price.toLocaleString('vi-VN')}đ
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  heading: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  key: {
    fontSize: 14,
    color: '#64748B',
  },
  val: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
    maxWidth: '65%',
    textAlign: 'right',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    marginTop: 8,
    paddingTop: 12,
  },
  totalKey: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  totalVal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E3A8A',
  },
});