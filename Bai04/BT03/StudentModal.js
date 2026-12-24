import React, { useState, useEffect } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

export default function StudentModal({ visible, classes, initialStudent, onClose, onSave }) {
  const [classId, setClassId] = useState(null);
  const [code, setCode] = useState('');
  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [score, setScore] = useState('');

  useEffect(() => {
    if (initialStudent) {
      setClassId(initialStudent.class_id);
      setCode(initialStudent.code);
      setFullname(initialStudent.fullname);
      setEmail(initialStudent.email);
      setPhone(initialStudent.phone);
      setScore(String(initialStudent.score));
    } else {
      setClassId(classes[0]?.id ?? null);
      setCode('');
      setFullname('');
      setEmail('');
      setPhone('');
      setScore('');
    }
  }, [initialStudent, classes, visible]);

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.backdrop}>
        <View style={styles.box}>
          <Text style={styles.heading}>{initialStudent ? 'Sửa sinh viên' : 'Thêm sinh viên'}</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.classRow}>
            {classes.map((c) => (
              <TouchableOpacity
                key={c.id}
                style={[styles.chip, classId === c.id && styles.chipActive]}
                onPress={() => setClassId(c.id)}
              >
                <Text style={[styles.chipText, classId === c.id && styles.chipTextActive]}>{c.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
          <TextInput style={styles.input} placeholder="Mã SV (VD: SV21)" value={code} onChangeText={setCode} />
          <TextInput style={styles.input} placeholder="Họ và tên" value={fullname} onChangeText={setFullname} />
          <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} />
          <TextInput style={styles.input} placeholder="Số điện thoại" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
          <TextInput style={styles.input} placeholder="Điểm (0 - 10)" value={score} onChangeText={setScore} keyboardType="decimal-pad" />
          <View style={styles.row}>
            <TouchableOpacity style={styles.cancel} onPress={onClose}>
              <Text style={styles.btnText}>Hủy</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.save}
              onPress={() => onSave({ class_id: classId, code, fullname, email, phone, score })}
            >
              <Text style={styles.btnText}>Lưu</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(15,23,42,0.45)', justifyContent: 'center', padding: 16 },
  box: { backgroundColor: '#fff', borderRadius: 16, padding: 16 },
  heading: { fontSize: 18, fontWeight: '700', marginBottom: 10, color: '#0f172a' },
  classRow: { maxHeight: 40, marginBottom: 10 },
  chip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, backgroundColor: '#f1f5f9', marginRight: 8 },
  chipActive: { backgroundColor: '#0f766e' },
  chipText: { fontSize: 12, fontWeight: '600', color: '#0f172a' },
  chipTextActive: { color: '#fff' },
  input: { borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 10, padding: 10, marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10, marginTop: 6 },
  cancel: { backgroundColor: '#64748b', paddingHorizontal: 14, paddingVertical: 9, borderRadius: 10 },
  save: { backgroundColor: '#0f766e', paddingHorizontal: 14, paddingVertical: 9, borderRadius: 10 },
  btnText: { color: '#fff', fontWeight: '700' },
});