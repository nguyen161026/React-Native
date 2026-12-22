import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  Platform,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ProfileCard from './components/ProfileCard';

const STORAGE_KEY = '@profile_app_student_v1';

const EMPTY_FORM = {
  studentId: '',
  fullName: '',
  className: '',
  email: '',
  hobbies: '',
};

export default function App() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [savedProfile, setSavedProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          setSavedProfile(parsed);
          setForm(parsed);
        }
      } catch (e) {
        setErrorMsg('Không thể đọc dữ liệu hồ sơ đã lưu.');
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, []);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const validateForm = () => {
    const studentId = form.studentId.trim();
    const fullName = form.fullName.trim();
    const className = form.className.trim();
    const email = form.email.trim();
    const hobbies = form.hobbies.trim();

    if (!studentId || !fullName || !className || !email || !hobbies) {
      return 'Vui lòng nhập đầy đủ mã sinh viên, họ tên, lớp, email và sở thích.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return 'Email không đúng định dạng.';
    }
    return '';
  };

  const handleSave = async () => {
    const validationError = validateForm();
    if (validationError) {
      setErrorMsg(validationError);
      setStatusMsg('');
      return;
    }

    const payload = {
      studentId: form.studentId.trim(),
      fullName: form.fullName.trim(),
      className: form.className.trim(),
      email: form.email.trim(),
      hobbies: form.hobbies.trim(),
    };

    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      setSavedProfile(payload);
      setForm(payload);
      setIsEditing(false);
      setErrorMsg('');
      setStatusMsg(isEditing ? 'Đã cập nhật hồ sơ thành công.' : 'Đã lưu hồ sơ thành công.');
    } catch (e) {
      setErrorMsg('Lưu hồ sơ thất bại.');
    }
  };

  const handleStartEdit = () => {
    if (!savedProfile) return;
    setForm(savedProfile);
    setIsEditing(true);
    setErrorMsg('');
    setStatusMsg('');
  };

  const handleCancelEdit = () => {
    setForm(savedProfile || EMPTY_FORM);
    setIsEditing(false);
    setErrorMsg('');
  };

  const performDelete = async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      setSavedProfile(null);
      setForm(EMPTY_FORM);
      setIsEditing(false);
      setErrorMsg('');
      setStatusMsg('Đã xóa hồ sơ khỏi AsyncStorage.');
    } catch (e) {
      setErrorMsg('Xóa hồ sơ thất bại.');
    }
  };

  const handleConfirmDelete = () => {
    if (!savedProfile) return;

    if (Platform.OS === 'web') {
      const ok = window.confirm('Bạn có chắc chắn muốn xóa hồ sơ sinh viên này không?');
      if (ok) performDelete();
      return;
    }

    Alert.alert(
      'Xác nhận xóa hồ sơ',
      'Bạn có chắc chắn muốn xóa hồ sơ đã lưu không?',
      [
        { text: 'Hủy', style: 'cancel' },
        { text: 'Xóa', style: 'destructive', onPress: performDelete },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>ProfileApp</Text>
          <Text style={styles.subtitle}>Quản lý hồ sơ sinh viên với AsyncStorage</Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>
            {isEditing ? 'Cập nhật hồ sơ' : 'Nhập thông tin sinh viên'}
          </Text>

          <TextInput
            value={form.studentId}
            onChangeText={(v) => updateField('studentId', v)}
            placeholder="Mã sinh viên *"
            placeholderTextColor="#94a3b8"
            style={styles.input}
          />
          <TextInput
            value={form.fullName}
            onChangeText={(v) => updateField('fullName', v)}
            placeholder="Họ và tên *"
            placeholderTextColor="#94a3b8"
            style={styles.input}
          />
          <TextInput
            value={form.className}
            onChangeText={(v) => updateField('className', v)}
            placeholder="Lớp (ví dụ: CD_CNTT18B) *"
            placeholderTextColor="#94a3b8"
            style={styles.input}
          />
          <TextInput
            value={form.email}
            onChangeText={(v) => updateField('email', v)}
            placeholder="Email *"
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#94a3b8"
            style={styles.input}
          />
          <TextInput
            value={form.hobbies}
            onChangeText={(v) => updateField('hobbies', v)}
            placeholder="Sở thích *"
            placeholderTextColor="#94a3b8"
            style={[styles.input, styles.textArea]}
            multiline
          />

          {errorMsg ? <Text style={styles.error}>{errorMsg}</Text> : null}
          {statusMsg ? <Text style={styles.status}>{statusMsg}</Text> : null}

          <View style={styles.btnRow}>
            <TouchableOpacity onPress={handleSave} style={styles.saveBtn}>
              <Text style={styles.saveText}>
                {isEditing ? 'Lưu cập nhật' : 'Lưu hồ sơ'}
              </Text>
            </TouchableOpacity>
            {isEditing ? (
              <TouchableOpacity onPress={handleCancelEdit} style={styles.cancelBtn}>
                <Text style={styles.cancelText}>Hủy</Text>
              </TouchableOpacity>
            ) : null}
          </View>
        </View>

        {loading ? (
          <ActivityIndicator size="small" color="#0f766e" style={{ marginTop: 12 }} />
        ) : (
          <ProfileCard
            profile={savedProfile}
            onEdit={handleStartEdit}
            onDelete={handleConfirmDelete}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#eef6f3',
  },
  container: {
    padding: 16,
    gap: 14,
  },
  header: {
    backgroundColor: '#0f766e',
    borderRadius: 16,
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#ffffff',
  },
  subtitle: {
    marginTop: 4,
    fontSize: 13,
    color: '#ccfbf1',
  },
  formCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 2,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0f172a',
    backgroundColor: '#f8fafc',
  },
  textArea: {
    minHeight: 72,
    textAlignVertical: 'top',
  },
  error: {
    fontSize: 13,
    color: '#dc2626',
    fontWeight: '600',
  },
  status: {
    fontSize: 13,
    color: '#0f766e',
    fontWeight: '600',
  },
  btnRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  saveBtn: {
    flex: 1,
    backgroundColor: '#0f766e',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
  },
  cancelBtn: {
    paddingHorizontal: 16,
    backgroundColor: '#e2e8f0',
    borderRadius: 10,
    justifyContent: 'center',
  },
  cancelText: {
    color: '#0f172a',
    fontWeight: '700',
    fontSize: 14,
  },
});