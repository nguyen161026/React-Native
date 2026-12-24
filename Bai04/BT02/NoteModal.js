import React, { useState, useEffect } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { CATEGORIES } from '../storage/notesStorage';

const EDITABLE_CATEGORIES = CATEGORIES.filter((c) => c !== 'Tất cả');

export default function NoteModal({ visible, initialNote, onClose, onSave }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState(EDITABLE_CATEGORIES[0]);

  useEffect(() => {
    if (initialNote) {
      setTitle(initialNote.title);
      setContent(initialNote.content);
      setCategory(initialNote.category);
    } else {
      setTitle('');
      setContent('');
      setCategory(EDITABLE_CATEGORIES[0]);
    }
  }, [initialNote, visible]);

  const handleSubmit = () => {
    if (!title.trim()) return;
    onSave({ title: title.trim(), content: content.trim(), category });
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.backdrop}>
        <View style={styles.box}>
          <Text style={styles.heading}>{initialNote ? 'Sửa ghi chú' : 'Thêm ghi chú'}</Text>
          <TextInput
            style={styles.input}
            placeholder="Tiêu đề"
            value={title}
            onChangeText={setTitle}
          />
          <TextInput
            style={[styles.input, styles.area]}
            placeholder="Nội dung"
            multiline
            value={content}
            onChangeText={setContent}
          />
          <View style={styles.cats}>
            {EDITABLE_CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[styles.catBtn, category === cat && styles.catActive]}
                onPress={() => setCategory(cat)}
              >
                <Text style={[styles.catText, category === cat && styles.catTextActive]}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.row}>
            <TouchableOpacity style={styles.cancel} onPress={onClose}>
              <Text style={styles.btnText}>Hủy</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.save} onPress={handleSubmit}>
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
  input: { borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 10, padding: 10, marginBottom: 10 },
  area: { height: 96, textAlignVertical: 'top' },
  cats: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
  catBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10, backgroundColor: '#f1f5f9' },
  catActive: { backgroundColor: '#0f766e' },
  catText: { fontSize: 12, color: '#0f172a', fontWeight: '600' },
  catTextActive: { color: '#fff' },
  row: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10 },
  cancel: { backgroundColor: '#64748b', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10 },
  save: { backgroundColor: '#0f766e', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10 },
  btnText: { color: '#fff', fontWeight: '700' },
});