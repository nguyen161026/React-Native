import React, { useEffect, useMemo, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import {
  SAMPLE_NOTES,
  loadNotes,
  saveNotes,
  backupNotes,
  restoreNotes,
  clearNotesFile,
  getCategoryCounts,
} from './storage/notesStorage';
import CategoryStats from './components/CategoryStats';
import NoteItem from './components/NoteItem';
import NoteModal from './components/NoteModal';

function formatNow() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [modalVisible, setModalVisible] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    (async () => {
      const res = await loadNotes();
      setNotes(res.notes);
      if (res.status === 'corrupted') {
        setStatusMsg('Tệp notes.json không hợp lệ, đã khởi tạo danh sách rỗng.');
      } else if (res.status === 'created') {
        setStatusMsg('Đã tạo mới tệp notes.json.');
      }
    })();
  }, []);

  const counts = useMemo(() => getCategoryCounts(notes), [notes]);

  const filteredNotes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return notes.filter((n) => {
      const matchCat = selectedCategory === 'Tất cả' || n.category === selectedCategory;
      const matchQuery =
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q) ||
        n.id.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [notes, search, selectedCategory]);

  const handleSaveNote = async (data) => {
    let next;
    if (editingNote) {
      next = notes.map((n) =>
        n.id === editingNote.id ? { ...n, ...data, updatedAt: formatNow() } : n
      );
    } else {
      const code = `N${String(notes.length + 1).padStart(2, '0')}_${Date.now().toString().slice(-3)}`;
      next = [{ id: code, ...data, updatedAt: formatNow() }, ...notes];
    }
    setNotes(next);
    await saveNotes(next);
    setModalVisible(false);
    setEditingNote(null);
  };

  const handleDeleteNote = (id) => {
    Alert.alert('Xác nhận', 'Xóa ghi chú này?', [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: async () => {
          const next = notes.filter((n) => n.id !== id);
          setNotes(next);
          await saveNotes(next);
        },
      },
    ]);
  };

  const handleBackup = async () => {
    await backupNotes(notes);
    Alert.alert('Thành công', 'Đã sao lưu sang notes_backup.json.');
  };

  const handleRestore = async () => {
    const res = await restoreNotes();
    if (!res.ok) {
      Alert.alert('Khôi phục thất bại', res.message);
      return;
    }
    setNotes(res.notes);
    Alert.alert('Thành công', `Đã khôi phục ${res.notes.length} ghi chú.`);
  };

  const handleClearAll = async () => {
    await clearNotesFile();
    setNotes([]);
    Alert.alert('Đã xóa', 'Đã xóa toàn bộ dữ liệu trong notes.json.');
  };

  const handleSeedSample = async () => {
    setNotes(SAMPLE_NOTES);
    await saveNotes(SAMPLE_NOTES);
    Alert.alert('Đã nạp mẫu', 'Đã tạo 10 ghi chú kiểm thử và lưu vào notes.json.');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.heading}>My Notebook</Text>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => {
            setEditingNote(null);
            setModalVisible(true);
          }}
        >
          <Text style={styles.addText}>+ Thêm</Text>
        </TouchableOpacity>
      </View>

      {statusMsg ? <Text style={styles.status}>{statusMsg}</Text> : null}

      <TextInput
        style={styles.search}
        placeholder="Tìm theo mã, tiêu đề hoặc nội dung..."
        value={search}
        onChangeText={setSearch}
      />

      <CategoryStats
        counts={counts}
        total={notes.length}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />

      <View style={styles.toolRow}>
        <TouchableOpacity style={styles.toolBtn} onPress={handleSeedSample}>
          <Text style={styles.toolText}>Nạp 10 mẫu</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolBtn} onPress={handleBackup}>
          <Text style={styles.toolText}>Sao lưu</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolBtn} onPress={handleRestore}>
          <Text style={styles.toolText}>Khôi phục</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.toolBtn, styles.dangerBtn]} onPress={handleClearAll}>
          <Text style={styles.toolText}>Xóa hết</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredNotes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NoteItem
            note={item}
            onEdit={(note) => {
              setEditingNote(note);
              setModalVisible(true);
            }}
            onDelete={handleDeleteNote}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>Không có ghi chú nào.</Text>}
      />

      <NoteModal
        visible={modalVisible}
        initialNote={editingNote}
        onClose={() => {
          setModalVisible(false);
          setEditingNote(null);
        }}
        onSave={handleSaveNote}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#e6f4f1', padding: 14 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  heading: { fontSize: 22, fontWeight: '800', color: '#0f172a' },
  addBtn: { backgroundColor: '#0f766e', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10 },
  addText: { color: '#fff', fontWeight: '700' },
  status: { fontSize: 12, color: '#b45309', marginBottom: 8 },
  search: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.08)',
  },
  toolRow: { flexDirection: 'row', gap: 6, marginBottom: 12 },
  toolBtn: { flex: 1, backgroundColor: '#1e293b', paddingVertical: 8, borderRadius: 8, alignItems: 'center' },
  dangerBtn: { backgroundColor: '#991b1b' },
  toolText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  empty: { textAlign: 'center', color: '#64748b', marginTop: 32 },
});