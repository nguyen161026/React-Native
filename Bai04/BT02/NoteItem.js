import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function NoteItem({ note, onEdit, onDelete }) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.code}>#{note.id}</Text>
        <Text style={styles.badge}>{note.category}</Text>
      </View>
      <Text style={styles.title}>{note.title}</Text>
      <Text style={styles.content} numberOfLines={3}>{note.content}</Text>
      <View style={styles.footer}>
        <Text style={styles.date}>{note.updatedAt}</Text>
        <View style={styles.actions}>
          <TouchableOpacity style={styles.editBtn} onPress={() => onEdit(note)}>
            <Text style={styles.btnText}>Sửa</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.delBtn} onPress={() => onDelete(note.id)}>
            <Text style={styles.btnText}>Xóa</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(255,255,255,0.86)',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.08)',
  },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  code: { fontSize: 12, color: '#64748b', fontWeight: '700' },
  badge: { fontSize: 12, color: '#0f766e', fontWeight: '700' },
  title: { fontSize: 16, fontWeight: '700', color: '#0f172a', marginBottom: 4 },
  content: { fontSize: 14, color: '#334155', lineHeight: 20 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  date: { fontSize: 12, color: '#64748b' },
  actions: { flexDirection: 'row', gap: 8 },
  editBtn: { backgroundColor: '#0284c7', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  delBtn: { backgroundColor: '#dc2626', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  btnText: { color: '#fff', fontWeight: '600', fontSize: 12 },
});