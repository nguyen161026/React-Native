import React, { useEffect, useState, useCallback } from 'react';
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
  getClasses,
  getClassStats,
  addClass,
  updateClass,
  deleteClass,
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from './db/database';
import ClassStats from './components/ClassStats';
import ClassModal from './components/ClassModal';
import StudentItem from './components/StudentItem';
import StudentModal from './components/StudentModal';

export default function App() {
  const [classes, setClasses] = useState([]);
  const [stats, setStats] = useState([]);
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedClassId, setSelectedClassId] = useState(null);
  const [sortBy, setSortBy] = useState('fullname');
  const [sortDir, setSortDir] = useState('ASC');

  const [classModalVisible, setClassModalVisible] = useState(false);
  const [editingClass, setEditingClass] = useState(null);
  const [studentModalVisible, setStudentModalVisible] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  const refreshData = useCallback(async () => {
    try {
      const [cls, st, stu] = await Promise.all([
        getClasses(),
        getClassStats(),
        getStudents({ search, classId: selectedClassId, sortBy, sortDir }),
      ]);
      setClasses(cls);
      setStats(st);
      setStudents(stu);
    } catch (err) {
      Alert.alert('Lỗi cơ sở dữ liệu', err.message);
    }
  }, [search, selectedClassId, sortBy, sortDir]);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const handleSaveClass = async (name) => {
    try {
      if (editingClass) {
        await updateClass(editingClass.id, name);
      } else {
        await addClass(name);
      }
      setClassModalVisible(false);
      setEditingClass(null);
      await refreshData();
    } catch (err) {
      Alert.alert('Lỗi lớp học', err.message);
    }
  };

  const handleDeleteClass = (item) => {
    Alert.alert('Xác nhận', `Xóa lớp ${item.name}?`, [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteClass(item.id);
            if (selectedClassId === item.id) setSelectedClassId(null);
            await refreshData();
          } catch (err) {
            Alert.alert('Không thể xóa', err.message);
          }
        },
      },
    ]);
  };

  const handleSaveStudent = async (payload) => {
    try {
      if (editingStudent) {
        await updateStudent(editingStudent.id, payload);
      } else {
        await addStudent(payload);
      }
      setStudentModalVisible(false);
      setEditingStudent(null);
      await refreshData();
    } catch (err) {
      Alert.alert('Lỗi sinh viên', err.message);
    }
  };

  const handleDeleteStudent = (item) => {
    Alert.alert('Xác nhận', `Xóa sinh viên ${item.code} - ${item.fullname}?`, [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: async () => {
          await deleteStudent(item.id);
          await refreshData();
        },
      },
    ]);
  };

  const toggleSort = (field) => {
    if (sortBy === field) {
      setSortDir((prev) => (prev === 'ASC' ? 'DESC' : 'ASC'));
    } else {
      setSortBy(field);
      setSortDir('ASC');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Student Manager</Text>
        <View style={styles.headerBtns}>
          <TouchableOpacity
            style={styles.secondaryBtn}
            onPress={() => {
              setEditingClass(null);
              setClassModalVisible(true);
            }}
          >
            <Text style={styles.btnText}>+ Lớp</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => {
              setEditingStudent(null);
              setStudentModalVisible(true);
            }}
          >
            <Text style={styles.btnText}>+ SV</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TextInput
        style={styles.search}
        placeholder="Tìm theo mã hoặc họ tên sinh viên..."
        value={search}
        onChangeText={setSearch}
      />

      <ClassStats
        stats={stats}
        selectedClassId={selectedClassId}
        onSelectClass={setSelectedClassId}
        onEditClass={(item) => {
          setEditingClass(item);
          setClassModalVisible(true);
        }}
        onDeleteClass={handleDeleteClass}
      />

      <View style={styles.sortRow}>
        <TouchableOpacity style={styles.sortBtn} onPress={() => toggleSort('fullname')}>
          <Text style={styles.sortText}>
            Tên {sortBy === 'fullname' ? (sortDir === 'ASC' ? '↑' : '↓') : ''}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.sortBtn} onPress={() => toggleSort('score')}>
          <Text style={styles.sortText}>
            Điểm {sortBy === 'score' ? (sortDir === 'ASC' ? '↑' : '↓') : ''}
          </Text>
        </TouchableOpacity>
        <Text style={styles.countText}>Kết quả: {students.length}</Text>
      </View>

      <FlatList
        data={students}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <StudentItem
            student={item}
            onEdit={(stu) => {
              setEditingStudent(stu);
              setStudentModalVisible(true);
            }}
            onDelete={handleDeleteStudent}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>Không có sinh viên phù hợp.</Text>}
      />

      <ClassModal
        visible={classModalVisible}
        initialClass={editingClass}
        onClose={() => {
          setClassModalVisible(false);
          setEditingClass(null);
        }}
        onSave={handleSaveClass}
      />

      <StudentModal
        visible={studentModalVisible}
        classes={classes}
        initialStudent={editingStudent}
        onClose={() => {
          setStudentModalVisible(false);
          setEditingStudent(null);
        }}
        onSave={handleSaveStudent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#e6f4f1', padding: 14 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  heading: { fontSize: 22, fontWeight: '800', color: '#0f172a' },
  headerBtns: { flexDirection: 'row', gap: 8 },
  secondaryBtn: { backgroundColor: '#1e293b', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10 },
  primaryBtn: { backgroundColor: '#0f766e', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10 },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  search: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.08)',
  },
  sortRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  sortBtn: { backgroundColor: '#ffffff', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, borderWidth: 1, borderColor: '#cbd5e1' },
  sortText: { fontSize: 12, fontWeight: '700', color: '#0f172a' },
  countText: { marginLeft: 'auto', fontSize: 12, color: '#475569', fontWeight: '600' },
  empty: { textAlign: 'center', color: '#64748b', marginTop: 32 },
});