import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  StatusBar,
} from 'react-native';
import Header from './components/Header';
import DaySelector from './components/DaySelector';
import ScheduleCard from './components/ScheduleCard';

const DAYS = [
  { key: 'T2', short: 'T2', full: 'Thứ Hai', date: '14/12' },
  { key: 'T3', short: 'T3', full: 'Thứ Ba', date: '15/12' },
  { key: 'T4', short: 'T4', full: 'Thứ Tư', date: '16/12' },
  { key: 'T5', short: 'T5', full: 'Thứ Năm', date: '17/12' },
  { key: 'T6', short: 'T6', full: 'Thứ Sáu', date: '18/12' },
  { key: 'T7', short: 'T7', full: 'Thứ Bảy', date: '19/12' },
  { key: 'CN', short: 'CN', full: 'Chủ Nhật', date: '20/12' },
];

const SCHEDULES = [
  {
    id: '1',
    day: 'T2',
    subject: 'Lập trình Di động với React Native',
    room: 'A204',
    time: '07:30 - 09:45',
    lecturer: 'ThS. Trần Ngọc Minh',
    color: '#2563EB',
  },
  {
    id: '2',
    day: 'T2',
    subject: 'Phát triển Ứng dụng Web Node.js',
    room: 'B102',
    time: '10:00 - 11:30',
    lecturer: 'ThS. Trần Ngọc Minh',
    color: '#059669',
  },
  {
    id: '3',
    day: 'T3',
    subject: 'Cơ sở dữ liệu SQL Server & MongoDB',
    room: 'C301',
    time: '07:30 - 10:30',
    lecturer: 'ThS. Lê Văn C',
    color: '#D97706',
  },
  {
    id: '4',
    day: 'T4',
    subject: 'Thiết kế Đồ họa Vector (Illustrator)',
    room: 'D105',
    time: '13:30 - 16:00',
    lecturer: 'GV. Phạm Thị D',
    color: '#7C3AED',
  },
  {
    id: '5',
    day: 'T5',
    subject: 'Lập trình Web với ASP.NET Core',
    room: 'A302',
    time: '08:00 - 10:30',
    lecturer: 'ThS. Hoàng Minh E',
    color: '#DB2777',
  },
  {
    id: '6',
    day: 'T6',
    subject: 'Tiếng Anh Chuyên ngành CNTT',
    room: 'B205',
    time: '14:00 - 15:45',
    lecturer: 'GV. Đỗ Thị F',
    color: '#0891B2',
  },
];

export default function App() {
  const [selectedDay, setSelectedDay] = useState('T2');

  const currentDayObj = DAYS.find((d) => d.key === selectedDay);
  const daySchedules = SCHEDULES.filter((item) => item.day === selectedDay);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#1E3A8A" />

      <Header
        appName="ScheduleApp"
        studentName="A Nguyên"
        className="CD_CNTT18B"
      />

      <DaySelector
        days={DAYS}
        selectedDay={selectedDay}
        onSelectDay={setSelectedDay}
      />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>
          Lịch học {currentDayObj?.full} ({currentDayObj?.date})
        </Text>

        {daySchedules.length > 0 ? (
          daySchedules.map((item) => (
            <ScheduleCard key={item.id} item={item} />
          ))
        ) : (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyIcon}>📅</Text>
            <Text style={styles.emptyTitle}>Không có lịch học</Text>
            <Text style={styles.emptyDesc}>
              Hôm nay ({currentDayObj?.full}) bạn không có tiết học nào. Hãy chọn ngày khác hoặc dành thời gian tự học.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 12,
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginTop: 8,
  },
  emptyIcon: {
    fontSize: 34,
    marginBottom: 8,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  emptyDesc: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 19,
  },
});