import React, { useState, useEffect } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function ClassModal({ visible, initialClass, onClose, onSave }) {
  const [name, setName] = useState('');

  useEffect(() => {
    setName(initialClass ? initialClass.name : '');
  }, [initialClass, visible]);

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.backdrop}>
        <View style={styles.box}>
          <Text style={styles.heading}>{initialClass ? 'Sửa lớp học' : 'Thêm lớp học'}</Text>
          <TextInput
            style={styles.input}
            placeholder="Ví dụ: CD_CNTT18D"
            value={name}
            onChangeText={setName}
          />
          <View style={styles.row}>
            <TouchableOpacity style={styles.cancel} onPress={onClose}>
              <Text style={styles.btnText}>Hủy</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.save} onPress={() => onSave(name)}>
              <Text style={styles.btnText}>Lưu</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(15,23,42,0.45)', justifyContent: 'center', padding: 18 },
  box: { backgroundColor: '#fff', borderRadius: 16, padding: 18 },
  heading: { fontSize: 18, fontWeight: '700', marginBottom: 12, color: '#0f172a' },
  input: { borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 10, padding: 10, marginBottom: 14 },
  row: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10 },
  cancel: { backgroundColor: '#64748b', paddingHorizontal: 14, paddingVertical: 9, borderRadius: 10 },
  save: { backgroundColor: '#0f766e', paddingHorizontal: 14, paddingVertical: 9, borderRadius: 10 },
  btnText: { color: '#fff', fontWeight: '700' },
});