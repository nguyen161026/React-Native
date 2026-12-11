import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import ProgressCard from './components/ProgressCard';
import ActionButton from './components/ActionButton';
import AnimatedMessage from './components/AnimatedMessage';

export default function App() {
  const targetMinutes = 60;
  const [minutes, setMinutes] = useState(20);
  const [isRunning, setIsRunning] = useState(false);

  const isCompleted = minutes >= targetMinutes;

  const handleStartOrBoost = () => {
    setIsRunning(true);
    setMinutes((prev) => Math.min(targetMinutes, prev + 20));
  };

  const handleReset = () => {
    setIsRunning(false);
    setMinutes(0);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F1F5F9" />

      <View style={styles.container}>
        <Text style={styles.headerTitle}>Rèn Luyện & Học Tập</Text>
        <Text style={styles.studentInfo}>
          A Nguyên • Lớp CD_CNTT18B • Công nghệ thông tin
        </Text>

        <ProgressCard
          goalTitle="Ôn tập React Native & Lập trình mỗi ngày"
          current={minutes}
          target={targetMinutes}
        />

        <ActionButton
          label={
            isCompleted
              ? 'Đã đạt mục tiêu hôm nay'
              : isRunning
              ? 'Bắt đầu phiên tiếp theo (+20 phút)'
              : 'Bắt đầu rèn luyện (+20 phút)'
          }
          onPress={handleStartOrBoost}
        />

        <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
          <Text style={styles.resetText}>Đặt lại tiến độ</Text>
        </TouchableOpacity>

        <AnimatedMessage
          visible={isCompleted}
          message={`Chúc mừng A Nguyên đã hoàn thành ${targetMinutes}/${targetMinutes} phút mục tiêu rèn luyện hôm nay!`}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  container: {
    flex: 1,
    padding: 18,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  studentInfo: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
    marginBottom: 20,
  },
  resetBtn: {
    marginTop: 12,
    alignItems: 'center',
    paddingVertical: 8,
  },
  resetText: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '600',
  },
});