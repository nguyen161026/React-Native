import React, { useEffect, useRef, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  AppState,
  Alert,
  Keyboard,
  StyleSheet,
} from 'react-native';
import NoteCard from './components/NoteCard';
import NoteEditorModal from './components/NoteEditorModal';
import { loadNotes, saveNotes, loadDraft, saveDraft, clearDraft } from './storage/noteStorage';
const FILTER_CATEGORIES = ['Tất cả', 'Quan trọng', 'Học tập', 'Công việc', 'Cá nhân', 'Ý tưởng'];

export default function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [editorVisible, setEditorVisible] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [draftRestored, setDraftRestored] = useState(false);

  const activeDraftRef = useRef(null);
  const editorVisibleRef = useRef(false);
  editorVisibleRef.current = editorVisible;

  useEffect(() => {
    const init = async () => {
      const saved = await loadNotes();
      setNotes(saved);
      const draft = await loadDraft();
      if (draft && (draft.title || draft.content)) {
        activeDraftRef.current = draft;
        setEditingNote(draft);
        setDraftRestored(true);
        setEditorVisible(true);
      }
    };
    init();

    const sub = AppState.addEventListener('change', async (nextState) => {
      if (nextState !== 'active' && editorVisibleRef.current && activeDraftRef.current) {
        await saveDraft(activeDraftRef.current);
      }
    });
    return () => sub.remove();
  }, []);

  const persistNotes = async (nextNotes) => {
    setNotes(nextNotes);
    await saveNotes(nextNotes);
  };

  const handleSaveNote = async (payload) => {
    const now = Date.now();
    let nextNotes;
    if (payload.id) {
      nextNotes = notes.map((n) => (n.id === payload.id ? { ...n, ...payload, updatedAt: now } : n));
    } else {
      nextNotes = [{ ...payload, id: String(now), updatedAt: now }, ...notes];
    }
    await persistNotes(nextNotes);
    activeDraftRef.current = null;
    setDraftRestored(false);
    setEditorVisible(false);
    await clearDraft();
  };

  const handleDeleteNote = (note) => {
    Alert.alert('Xác nhận xóa', `Bạn có chắc muốn xóa "${note.title || 'ghi chú này'}"?`, [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: async () => {
          const nextNotes = notes.filter((n) => n.id !== note.id);
          await persistNotes(nextNotes);
        },
      },
    ]);
  };

  const handleToggleImportant = async (id) => {
    const nextNotes = notes.map((n) => (n.id === id ? { ...n, important: !n.important } : n));
    await persistNotes(nextNotes);
  };

  const filteredNotes = notes.filter((n) => {
    const matchCategory =
      selectedCategory === 'Tất cả' ||
      (selectedCategory === 'Quan trọng' && n.important) ||
      n.category === selectedCategory;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      (n.title || '').toLowerCase().includes(q) ||
      (n.content || '').toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.appTitle}>OfflineNoteApp</Text>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => {
            const fresh = { title: '', content: '', category: 'Học tập', important: false };
            activeDraftRef.current = fresh;
            setEditingNote(fresh);
            setDraftRestored(false);
            setEditorVisible(true);
          }}
        >
          <Text style={styles.addBtnText}>+ Thêm</Text>
        </TouchableOpacity>
      </View>

      <TextInput
        placeholder="Tìm kiếm ghi chú..."
        value={search}
        onChangeText={setSearch}
        onSubmitEditing={Keyboard.dismiss}
        style={styles.searchInput}
      />

      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={FILTER_CATEGORIES}
        keyExtractor={(item) => item}
        style={styles.filterList}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.filterChip, selectedCategory === item && styles.filterChipActive]}
            onPress={() => setSelectedCategory(item)}
          >
            <Text style={[styles.filterText, selectedCategory === item && styles.filterTextActive]}>
              {item}
            </Text>
          </TouchableOpacity>
        )}
      />

      <FlatList
        data={filteredNotes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onEdit={(note) => {
              activeDraftRef.current = note;
              setEditingNote(note);
              setDraftRestored(false);
              setEditorVisible(true);
            }}
            onDelete={handleDeleteNote}
            onToggleImportant={handleToggleImportant}
          />
        )}
      />

      <NoteEditorModal
        visible={editorVisible}
        initialNote={editingNote}
        draftRestored={draftRestored}
        onDraftChange={(draft) => {
          activeDraftRef.current = draft;
        }}
        onSave={handleSaveNote}
        onClose={() => {
          Keyboard.dismiss();
          setEditorVisible(false);
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#dbe7df', padding: 16 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  appTitle: { fontSize: 22, fontWeight: '800', color: '#1b2621' },
  addBtn: { backgroundColor: '#2d5a47', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12 },
  addBtnText: { color: '#fff', fontWeight: '700' },
  searchInput: {
    backgroundColor: 'rgba(255,255,255,0.82)',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 10,
  },
  filterList: { maxHeight: 42, marginBottom: 12 },
  filterChip: {
    backgroundColor: 'rgba(255,255,255,0.65)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    marginRight: 8,
  },
  filterChipActive: { backgroundColor: '#2d5a47' },
  filterText: { color: '#2d5a47', fontWeight: '600' },
  filterTextActive: { color: '#fff' },
  listContent: { paddingBottom: 32 },
});