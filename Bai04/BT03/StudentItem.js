import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function StudentItem({ student, onEdit, onDelete }) {
  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <Text style={styles.code}>{student.code} · {student.class_name}</Text>
        <Text style={styles.score}>Điểm: {student.score}</Text>
      </View>
      <Text style={styles.name}>{student.fullname}</Text>
      <Text style={styles.info}>{student.email} · {student.phone}</Text>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.editBtn} onPress={() => onEdit(student)}>
          <Text style={styles.btnText}>Sửa</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.delBtn} onPress={() => onDelete(student)}>
          <Text style={styles.btnText}>Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(255,255,255,0.88)',
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.08)',
  },
  top: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  code: { fontSize: 12, fontWeight: '700', color: '#0f766e' },
  score: { fontSize: 12, fontWeight: '700', color: '#0f172a' },
  name: { fontSize: 16, fontWeight: '700', color: '#0f172a' },
  info: { fontSize: 13, color: '#475569', marginTop: 2 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8, marginTop: 8 },
  editBtn: { backgroundColor: '#0284c7', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  delBtn: { backgroundColor: '#dc2626', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  btnText: { color: '#fff', fontSize: 12, fontWeight: '600' },
});