import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function BottomMenu() {
  const [activeTab, setActiveTab] = useState('Trang chủ');

  const menus = [
    { id: 'Trang chủ', icon: '🏠' },
    { id: 'Khóa học', icon: '📚' },
    { id: 'Lịch học', icon: '📅' },
    { id: 'Cá nhân', icon: '👤' },
  ];

  return (
    <View style={styles.container}>
      {menus.map((item) => {
        const isActive = activeTab === item.id;
        return (
          <TouchableOpacity
            key={item.id}
            style={styles.tab}
            onPress={() => setActiveTab(item.id)}
          >
            <Text style={styles.icon}>{item.icon}</Text>
            <Text style={[styles.label, isActive && styles.activeLabel]}>
              {item.id}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingVertical: 10,
    justifyContent: 'space-around',
  },
  tab: {
    alignItems: 'center',
  },
  icon: {
    fontSize: 20,
  },
  label: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 3,
  },
  activeLabel: {
    color: '#1E3A8A',
    fontWeight: 'bold',
  },
});