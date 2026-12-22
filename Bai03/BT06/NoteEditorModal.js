import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Keyboard,
  TouchableWithoutFeedback,
  Platform,
  Alert,
  StyleSheet,
} from 'react-native';

const CATEGORIES = ['Học tập', 'Công việc', 'Cá nhân', 'Ý tưởng'];

let memoryClipboard = '';

function getExpoClipboard() {
  try {
    const modName = 'expo-clipboard';
    const req = eval('require');
    return req ? req(modName) : null;
  } catch (_) {
    return null;
  }
}

async function copyText(text) {
  const value = text || '';
  memoryClipboard = value;

  const expoClip = getExpoClipboard();
  if (expoClip?.setStringAsync) {
    try {
      await expoClip.setStringAsync(value);
      return;
    } catch (_) {}
  }

  if (
    Platform.OS === 'web' &&
    typeof navigator !== 'undefined' &&
    navigator.clipboard?.writeText
  ) {
    try {
      await navigator.clipboard.writeText(value);
    } catch (_) {}
  }
}

async function pasteText() {
  const expoClip = getExpoClipboard();
  if (expoClip?.getStringAsync) {
    try {
      const value = await expoClip.getStringAsync();
      if (value) return value;
    } catch (_) {}
  }

  if (
    Platform.OS === 'web' &&
    typeof navigator !== 'undefined' &&
    navigator.clipboard?.readText
  ) {
    try {
      const value = await navigator.clipboard.readText();
      if (value) return value;
    } catch (_) {}
  }

  return memoryClipboard;
}

export default function NoteEditorModal({
  visible,
  initialNote,
  draftRestored,
  onDraftChange,
  onSave,
  onClose,
}) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [important, setImportant] = useState(false);

  useEffect(() => {
    if (visible && initialNote) {
      setTitle(initialNote.title || '');
      setContent(initialNote.content || '');
      setCategory(initialNote.category || CATEGORIES[0]);
      setImportant(Boolean(initialNote.important));
    }
  }, [initialNote, visible]);

  const updateDraft = (next) => {
    const payload = {
      id: initialNote?.id ?? null,
      title,
      content,
      category,
      important,
      ...next,
    };
    onDraftChange(payload);
  };

  const handleCopy = async () => {
    await copyText(content);
    Alert.alert('Clipboard', 'Đã sao chép nội dung ghi chú.');
  };

  const handlePaste = async () => {
    const text = await pasteText();
    if (!text) {
      Alert.alert('Clipboard', 'Không có nội dung để dán.');
      return;
    }
    const nextContent = content ? `${content}\n${text}` : text;
    setContent(nextContent);
    updateDraft({ content: nextContent });
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.backdrop}>
          <View style={styles.sheet}>
            {draftRestored && (
              <View style={styles.banner}>
                <Text style={styles.bannerText}>Đã khôi phục bản nháp đang soạn</Text>
              </View>
            )}
            <Text style={styles.heading}>
              {initialNote?.id ? 'Sửa ghi chú' : 'Thêm ghi chú'}
            </Text>
            <TextInput
              placeholder="Tiêu đề..."
              value={title}
              onChangeText={(v) => {
                setTitle(v);
                updateDraft({ title: v });
              }}
              style={styles.input}
            />
            <View style={styles.chips}>
              {CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={[styles.chip, category === cat && styles.chipActive]}
                  onPress={() => {
                    setCategory(cat);
                    updateDraft({ category: cat });
                  }}
                >
                  <Text style={[styles.chipText, category === cat && styles.chipTextActive]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={styles.toolbar}>
              <TouchableOpacity style={styles.toolBtn} onPress={handleCopy}>
                <Text style={styles.toolText}>Sao chép</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.toolBtn} onPress={handlePaste}>
                <Text style={styles.toolText}>Dán Clipboard</Text>
              </TouchableOpacity>
            </View>
            <TextInput
              placeholder="Nội dung ghi chú..."
              value={content}
              multiline
              onChangeText={(v) => {
                setContent(v);
                updateDraft({ content: v });
              }}
              style={[styles.input, styles.textarea]}
            />
            <View style={styles.actions}>
              <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
                <Text style={styles.cancelText}>Hủy</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.saveBtn}
                onPress={() => {
                  Keyboard.dismiss();
                  onSave({ id: initialNote?.id ?? null, title, content, category, important });
                }}
              >
                <Text style={styles.saveText}>Lưu</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.35)' },
  sheet: { backgroundColor: '#f5f8f6', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20 },
  banner: { backgroundColor: '#fff1c2', padding: 10, borderRadius: 12, marginBottom: 12 },
  bannerText: { color: '#6b4e00', fontWeight: '600', textAlign: 'center' },
  heading: { fontSize: 18, fontWeight: '700', marginBottom: 12, color: '#1b2621' },
  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#d5e0da',
    marginBottom: 12,
  },
  textarea: { height: 150, textAlignVertical: 'top' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, backgroundColor: '#e4ece7' },
  chipActive: { backgroundColor: '#2d5a47' },
  chipText: { color: '#2d5a47', fontSize: 13 },
  chipTextActive: { color: '#fff', fontWeight: '600' },
  toolbar: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  toolBtn: { flex: 1, backgroundColor: '#e9efec', padding: 10, borderRadius: 10, alignItems: 'center' },
  toolText: { color: '#1b2621', fontWeight: '600' },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 12 },
  cancelBtn: { paddingHorizontal: 18, paddingVertical: 12, borderRadius: 12, backgroundColor: '#e2e8e4' },
  cancelText: { color: '#1b2621', fontWeight: '600' },
  saveBtn: { paddingHorizontal: 22, paddingVertical: 12, borderRadius: 12, backgroundColor: '#2d5a47' },
  saveText: { color: '#fff', fontWeight: '700' },
});