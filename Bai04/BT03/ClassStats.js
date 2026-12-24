import React from 'react';
import { ScrollView, TouchableOpacity, View, Text, StyleSheet } from 'react-native';

export default function ClassStats({ stats, selectedClassId, onSelectClass, onEditClass, onDeleteClass }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.row}>
      <TouchableOpacity
        style={[styles.card, selectedClassId === null && styles.activeCard]}
        onPress={() => onSelectClass(null)}
      >
        <Text style={[styles.title, selectedClassId === null && styles.activeText]}>Tất cả lớp</Text>
        <Text style={[styles.meta, selectedClassId === null && styles.activeText]}>
          {stats.reduce((sum, c) => sum + Number(c.student_count || 0), 0)} SV
        </Text>
      </TouchableOpacity>

      {stats.map((item) => {
        const active = selectedClassId === item.id;
        return (
          <View key={item.id} style={[styles.card, active && styles.activeCard]}>
            <TouchableOpacity onPress={() => onSelectClass(item.id)}>
              <Text style={[styles.title, active && styles.activeText]}>{item.name}</Text>
              <Text style={[styles.meta, active && styles.activeText]}>
                {item.student_count} SV · ĐTB: {item.avg_score}
              </Text>
            </TouchableOpacity>
            <View style={styles.actions}>
              <TouchableOpacity onPress={() => onEditClass(item)}>
                <Text style={[styles.link, active && styles.activeText]}>Sửa</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => onDeleteClass(item)}>
                <Text style={[styles.linkDanger, active && styles.activeText]}>Xóa</Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { maxHeight: 92, marginBottom: 10 },
  card: {
    backgroundColor: 'rgba(255,255,255,0.82)',
    borderRadius: 12,
    padding: 10,
    marginRight: 8,
    minWidth: 132,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.1)',
  },
  activeCard: { backgroundColor: '#0f766e', borderColor: '#0f766e' },
  title: { fontSize: 14, fontWeight: '700', color: '#0f172a' },
  meta: { fontSize: 12, color: '#475569', marginTop: 2 },
  actions: { flexDirection: 'row', gap: 12, marginTop: 6 },
  link: { fontSize: 12, color: '#0284c7', fontWeight: '600' },
  linkDanger: { fontSize: 12, color: '#dc2626', fontWeight: '600' },
  activeText: { color: '#ffffff' },
});