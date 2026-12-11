import React from 'react';
import { SafeAreaView, ScrollView, View, Text, StyleSheet, StatusBar } from 'react-native';
import Header from './components/Header';
import StatCard from './components/StatCard';
import CourseCard from './components/CourseCard';
import BottomMenu from './components/BottomMenu';

export default function App() {
  const courses = [
    {
      id: 1,
      title: 'Lập trình Di động với React Native',
      lecturer: 'ThS. Nguyễn Văn Anh',
      progress: 75,
      lessons: '12/16 bài',
      tagColor: '#2563EB',
    },
    {
      id: 2,
      title: 'Phát triển Ứng dụng Web Node.js',
      lecturer: 'ThS. Trần Thị Bình',
      progress: 90,
      lessons: '18/20 bài',
      tagColor: '#059669',
    },
    {
      id: 3,
      title: 'Cơ sở dữ liệu SQL Server & MongoDB',
      lecturer: 'ThS. Lê Văn Chính',
      progress: 60,
      lessons: '9/15 bài',
      tagColor: '#D97706',
    },
    {
      id: 4,
      title: 'Thiết kế Đồ họa Vector (Illustrator)',
      lecturer: 'GV. Phạm Thị Dung',
      progress: 100,
      lessons: '10/10 bài',
      tagColor: '#7C3AED',
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#1E3A8A" />
      
      <Header
        studentName="A Nguyên"
        className="CD_CNTT18B"
        major="Công nghệ thông tin"
        school="Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang"
      />

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Thống kê học tập</Text>
        <View style={styles.statsRow}>
          <StatCard title="Đang học" value="04" color="#2563EB" />
          <StatCard title="Hoàn thành" value="01" color="#059669" />
          <StatCard title="Điểm TB" value="8.6" color="#D97706" />
        </View>

        <Text style={styles.sectionTitle}>Danh sách môn học</Text>
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            title={course.title}
            lecturer={course.lecturer}
            progress={course.progress}
            lessons={course.lessons}
            tagColor={course.tagColor}
          />
        ))}
      </ScrollView>

      <BottomMenu />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  body: {
    flex: 1,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 18,
    marginBottom: 10,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: -4,
  },
});