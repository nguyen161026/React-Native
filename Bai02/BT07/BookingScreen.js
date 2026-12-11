import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet, Alert } from 'react-native';
import DateSelector from '../components/DateSelector';
import TimeSlot from '../components/TimeSlot';

const DATES = ['12/12/2026', '13/12/2026', '14/12/2026', '15/12/2026', '16/12/2026'];
const SLOTS = ['08:00', '09:30', '11:00', '14:00', '15:30', '17:00'];

export default function BookingScreen({ route, navigation }) {
  const { service, initialBooking } = route.params;

  const [customerName, setCustomerName] = useState(
    initialBooking?.customerName || 'A Nguyên'
  );
  const [selectedDate, setSelectedDate] = useState(
    initialBooking?.date || DATES[0]
  );
  const [selectedSlot, setSelectedSlot] = useState(
    initialBooking?.time || SLOTS[0]
  );

  const handleConfirm = () => {
    if (!customerName.trim()) {
      Alert.alert('Thiếu thông tin', 'Vui lòng nhập tên khách hàng trước khi xác nhận.');
      return;
    }

    navigation.navigate('Confirmation', {
      service,
      customerName: customerName.trim(),
      date: selectedDate,
      time: selectedSlot,
    });
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.serviceBox}>
        <Text style={styles.serviceLabel}>Dịch vụ đã chọn</Text>
        <Text style={styles.serviceName}>{service.title}</Text>
        <Text style={styles.servicePrice}>
          {service.duration} • {service.price.toLocaleString('vi-VN')}đ
        </Text>
      </View>

      <Text style={styles.label}>Tên khách hàng</Text>
      <TextInput
        style={styles.input}
        placeholder="Nhập họ tên khách hàng..."
        placeholderTextColor="#94A3B8"
        value={customerName}
        onChangeText={setCustomerName}
      />

      <DateSelector
        dates={DATES}
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
      />

      <TimeSlot
        slots={SLOTS}
        selectedSlot={selectedSlot}
        onSelectSlot={setSelectedSlot}
      />

      <Pressable style={styles.confirmBtn} onPress={handleConfirm}>
        <Text style={styles.confirmText}>Xác nhận</Text>
      </Pressable>

      <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Quay lại</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    padding: 16,
  },
  serviceBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#1E3A8A',
  },
  serviceLabel: {
    fontSize: 12,
    color: '#64748B',
  },
  serviceName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
    marginTop: 2,
  },
  servicePrice: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2563EB',
    marginTop: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14,
    color: '#0F172A',
    marginBottom: 16,
  },
  confirmBtn: {
    backgroundColor: '#1E3A8A',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  confirmText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  backBtn: {
    backgroundColor: '#E2E8F0',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 24,
  },
  backText: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '600',
  },
});