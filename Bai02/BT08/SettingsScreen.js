// screens/SettingsScreen.js
import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import TravelHeader from '../components/TravelHeader';

export default function SettingsScreen({ navigation }) {
  const [notify, setNotify] = useState(true);
  const [offlineMap, setOfflineMap] = useState(false);

  return (
    <View style={styles.container}>
      <TravelHeader title="Cài đặt" onOpenDrawer={() => navigation.openDrawer()} />
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.label}>Thông báo ưu đãi du lịch</Text>
          <Switch value={notify} onValueChange={setNotify} />
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Tải bản đồ ngoại tuyến</Text>
          <Switch value={offlineMap} onValueChange={setOfflineMap} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9' },
  card: { margin: 16, backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10 },
  label: { fontSize: 14, color: '#0F172A', fontWeight: '600' },
});