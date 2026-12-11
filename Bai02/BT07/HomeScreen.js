import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import ServiceCard from '../components/ServiceCard';

const SERVICES = [
  {
    id: '1',
    title: 'Vệ Sinh & Bảo Dưỡng Laptop',
    duration: '60 phút',
    price: 180000,
    description: 'Vệ sinh quạt tản nhiệt, thay keo tản nhiệt cao cấp, kiểm tra hiệu năng máy.',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
  },
  {
    id: '2',
    title: 'Cài Đặt Hệ Điều Hành & Phần Mềm',
    duration: '45 phút',
    price: 150000,
    description: 'Cài đặt Windows/macOS bản quyền, bộ công cụ lập trình và văn phòng tối ưu.',
    image: 'https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=400',
  },
  {
    id: '3',
    title: 'Nâng Cấp SSD & RAM Chuyên Sâu',
    duration: '40 phút',
    price: 220000,
    description: 'Lắp đặt ổ cứng SSD hoặc thanh RAM, sao lưu dữ liệu an toàn và test ổn định.',
    image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400',
  },
  {
    id: '4',
    title: 'Tối Ưu Mạng Wi-Fi & Camera Gia Đình',
    duration: '90 phút',
    price: 300000,
    description: 'Cấu hình bộ phát Wi-Fi, kiểm tra tín hiệu và thiết lập kết nối thiết bị thông minh.',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400',
  },
];

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.banner}>
        <Text style={styles.bannerTag}>BookingApp • A Nguyên (CD_CNTT18B)</Text>
        <Text style={styles.bannerTitle}>Đặt Lịch Dịch Vụ Nhanh Chóng</Text>
        <Text style={styles.bannerSub}>
          Chọn dịch vụ phù hợp, chủ động thời gian và xác nhận lịch hẹn chỉ trong vài bước.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Danh sách dịch vụ</Text>
      {SERVICES.map((item) => (
        <ServiceCard
          key={item.id}
          service={item}
          onPress={(service) => navigation.navigate('ServiceDetail', { service })}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    padding: 16,
  },
  banner: {
    backgroundColor: '#1E3A8A',
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
  },
  bannerTag: {
    color: '#93C5FD',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  bannerSub: {
    color: '#E2E8F0',
    fontSize: 13,
    marginTop: 6,
    lineHeight: 19,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 12,
  },
});