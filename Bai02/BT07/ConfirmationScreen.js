import React from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import BookingSummary from '../components/BookingSummary';

export default function ConfirmationScreen({ route, navigation }) {
  const { service, customerName, date, time } = route.params;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.successBanner}>
        <Text style={styles.successTitle}>✅ Đặt lịch thành công!</Text>
        <Text style={styles.successSub}>
          Vui lòng kiểm tra lại chi tiết hoặc bấm thay đổi lịch hẹn nếu cần.
        </Text>
      </View>

      <BookingSummary
        service={service}
        customerName={customerName}
        date={date}
        time={time}
      />

      <Pressable
        style={styles.changeBtn}
        onPress={() =>
          navigation.navigate('Booking', {
            service,
            initialBooking: { customerName, date, time },
          })
        }
      >
        <Text style={styles.changeText}>✎ Thay đổi lịch hẹn</Text>
      </Pressable>

      <Pressable
        style={styles.homeBtn}
        onPress={() => navigation.popToTop()}
      >
        <Text style={styles.homeText}>Về trang chủ</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  content: {
    padding: 16,
  },
  successBanner: {
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#10B981',
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#065F46',
  },
  successSub: {
    fontSize: 13,
    color: '#047857',
    marginTop: 4,
    lineHeight: 18,
  },
  changeBtn: {
    marginTop: 18,
    backgroundColor: '#2563EB',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  changeText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  homeBtn: {
    marginTop: 10,
    backgroundColor: '#1E3A8A',
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
  },
  homeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});