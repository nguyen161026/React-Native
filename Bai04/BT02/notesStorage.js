import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system/legacy';

const MEMORY_STORE = {
  notesJson: '[]',
  backupJson: null,
};

const HAS_NATIVE_FS =
  Platform.OS !== 'web' &&
  Boolean(FileSystem?.documentDirectory);

const NOTES_URI = HAS_NATIVE_FS
  ? `${FileSystem.documentDirectory}notes.json`
  : null;
const BACKUP_URI = HAS_NATIVE_FS
  ? `${FileSystem.documentDirectory}notes_backup.json`
  : null;

export const CATEGORIES = ['Tất cả', 'Học tập', 'Công việc', 'Cá nhân', 'Ý tưởng'];
const VALID_CATEGORIES = new Set(CATEGORIES.filter((c) => c !== 'Tất cả'));

export const SAMPLE_NOTES = [
  { id: 'N01', title: 'Ôn tập React Native', content: 'Ôn FlatList, state và vòng đời component.', category: 'Học tập', updatedAt: '24/12/2026 07:00' },
  { id: 'N02', title: 'Báo cáo thực tập', content: 'Hoàn thiện ảnh chụp màn hình và Readme.md.', category: 'Công việc', updatedAt: '24/12/2026 07:05' },
  { id: 'N03', title: 'Lịch đọc sách', content: 'Đọc 20 trang sách kỹ năng mỗi tối.', category: 'Cá nhân', updatedAt: '24/12/2026 07:10' },
  { id: 'N04', title: 'Ý tưởng app sổ tay', content: 'Thêm gắn thẻ màu theo danh mục.', category: 'Ý tưởng', updatedAt: '24/12/2026 07:12' },
  { id: 'N05', title: 'SQL Server & EF Core', content: 'Kiểm tra khóa ngoại và migration.', category: 'Học tập', updatedAt: '24/12/2026 07:15' },
  { id: 'N06', title: 'API quản lý công việc', content: 'Kiểm thử endpoint CRUD với Postman.', category: 'Công việc', updatedAt: '24/12/2026 07:18' },
  { id: 'N07', title: 'Danh sách mua sắm', content: 'Bút ghi chú, sổ tay, cáp sạc.', category: 'Cá nhân', updatedAt: '24/12/2026 07:20' },
  { id: 'N08', title: 'Giao diện glassmorphism', content: 'Tinh chỉnh độ mờ và viền thẻ.', category: 'Ý tưởng', updatedAt: '24/12/2026 07:22' },
  { id: 'N09', title: 'Từ vựng tiếng Anh', content: 'Ghi nhớ 15 từ chuyên ngành CNTT.', category: 'Học tập', updatedAt: '24/12/2026 07:24' },
  { id: 'N10', title: 'Sao lưu định kỳ', content: 'Xuất bản sao lưu JSON trước khi nộp bài.', category: 'Công việc', updatedAt: '24/12/2026 07:26' },
];

function isValidNote(item) {
  return (
    item &&
    typeof item === 'object' &&
    typeof item.id === 'string' && item.id.trim().length > 0 &&
    typeof item.title === 'string' && item.title.trim().length > 0 &&
    typeof item.content === 'string' &&
    typeof item.category === 'string' && VALID_CATEGORIES.has(item.category) &&
    typeof item.updatedAt === 'string'
  );
}

function parseNotesJson(raw) {
  if (typeof raw !== 'string' || raw.trim() === '') {
    return { ok: false, notes: [] };
  }
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed) || !parsed.every(isValidNote)) {
    return { ok: false, notes: [] };
  }
  return { ok: true, notes: parsed };
}

async function writeText(uri, key, content) {
  if (HAS_NATIVE_FS) {
    await FileSystem.writeAsStringAsync(uri, content, {
      encoding: FileSystem.EncodingType.UTF8,
    });
  } else {
    MEMORY_STORE[key] = content;
  }
}

async function readText(uri, key) {
  if (HAS_NATIVE_FS) {
    const info = await FileSystem.getInfoAsync(uri);
    if (!info.exists) return null;
    return FileSystem.readAsStringAsync(uri, {
      encoding: FileSystem.EncodingType.UTF8,
    });
  }
  return MEMORY_STORE[key];
}

export async function loadNotes() {
  try {
    const raw = await readText(NOTES_URI, 'notesJson');
    if (raw === null) {
      await saveNotes([]);
      return { notes: [], status: 'created' };
    }
    const res = parseNotesJson(raw);
    if (!res.ok) return { notes: [], status: 'corrupted' };
    return { notes: res.notes, status: 'ok' };
  } catch {
    return { notes: [], status: 'corrupted' };
  }
}

export async function saveNotes(notes) {
  await writeText(NOTES_URI, 'notesJson', JSON.stringify(notes, null, 2));
}

export async function backupNotes(notes) {
  await writeText(BACKUP_URI, 'backupJson', JSON.stringify(notes, null, 2));
}

export async function restoreNotes() {
  try {
    const raw = await readText(BACKUP_URI, 'backupJson');
    if (raw === null) {
      return { ok: false, message: 'Chưa có tệp sao lưu notes_backup.json.' };
    }
    const res = parseNotesJson(raw);
    if (!res.ok) {
      return { ok: false, message: 'Tệp sao lưu không hợp lệ.' };
    }
    await saveNotes(res.notes);
    return { ok: true, notes: res.notes };
  } catch {
    return { ok: false, message: 'Không thể đọc tệp sao lưu.' };
  }
}

export async function clearNotesFile() {
  await saveNotes([]);
}

export function getCategoryCounts(notes) {
  const counts = { 'Học tập': 0, 'Công việc': 0, 'Cá nhân': 0, 'Ý tưởng': 0 };
  if (!Array.isArray(notes)) return counts;
  for (const n of notes) {
    if (n?.category) counts[n.category] = (counts[n.category] || 0) + 1;
  }
  return counts;
}