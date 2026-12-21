import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  Alert,
  Platform,
  Modal,
  StyleSheet,
  StatusBar,
} from 'react-native';

export default function App() {
  const [statusMessage, setStatusMessage] = useState(
    'Chưa có thao tác nào được thực hiện.'
  );
  const [statusType, setStatusType] = useState('neutral'); // 'neutral' | 'success' | 'danger' | 'warning'
  const [sessionEnded, setSessionEnded] = useState(false);

  // State cho hộp thoại xác nhận (Modal 2 nút: Hủy bỏ / Đồng ý)
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [confirmConfig, setConfirmConfig] = useState({
    title: '',
    message: '',
    confirmText: 'Đồng ý',
    confirmColor: '#16A34A',
    onConfirm: null,
    onCancel: null,
  });

  const openConfirm = ({
    title,
    message,
    confirmText = 'Đồng ý',
    confirmColor = '#16A34A',
    onConfirm,
    onCancel,
  }) => {
    setConfirmConfig({
      title,
      message,
      confirmText,
      confirmColor,
      onConfirm,
      onCancel,
    });
    setConfirmVisible(true);
  };

  // 1. Nút Lưu thông tin: hiển thị thông báo thành công + cập nhật kết quả
  const handleSave = () => {
    setSessionEnded(false);

    const applySavedState = () => {
      setStatusMessage('Bạn đã lưu thông tin thành công!');
      setStatusType('success');
    };

    if (Platform.OS === 'web') {
      window.alert('Thông báo\n\nLưu thông tin thành công!');
      applySavedState();
    } else {
      Alert.alert('Thông báo', 'Lưu thông tin thành công!', [
        {
          text: 'OK',
          style: 'default',
          onPress: applySavedState,
        },
      ]);
    }
  };

  // 2. Nút Xóa dữ liệu: hộp thoại xác nhận Đồng ý / Hủy bỏ
  const handleDelete = () => {
    openConfirm({
      title: 'Xác nhận xóa dữ liệu',
      message: 'Bạn có chắc chắn muốn xóa dữ liệu này không?',
      confirmText: 'Đồng ý',
      confirmColor: '#DC2626',
      onCancel: () => {
        setStatusMessage('Người dùng đã chọn: Hủy bỏ xóa dữ liệu.');
        setStatusType('neutral');
      },
      onConfirm: () => {
        setSessionEnded(false);
        setStatusMessage('Người dùng đã chọn: Đồng ý — Dữ liệu đã được xóa.');
        setStatusType('danger');
      },
    });
  };

  // 3. Nút Thoát: hộp thoại xác nhận kết thúc phiên làm việc
  const handleExit = () => {
    openConfirm({
      title: 'Xác nhận thoát',
      message: 'Bạn có chắc chắn muốn kết thúc phiên làm việc không?',
      confirmText: 'Đồng ý',
      confirmColor: '#D97706',
      onCancel: () => {
        setStatusMessage('Người dùng đã chọn: Hủy bỏ thoát phiên làm việc.');
        setStatusType('neutral');
      },
      onConfirm: () => {
        setSessionEnded(true);
        setStatusMessage('Phiên làm việc đã kết thúc.');
        setStatusType('warning');
      },
    });
  };

  const getAccentColor = () => {
    switch (statusType) {
      case 'success':
        return '#16A34A';
      case 'danger':
        return '#DC2626';
      case 'warning':
        return '#D97706';
      default:
        return '#6B7280';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.card}>
        <Text style={styles.title}>Ứng dụng xác nhận thao tác</Text>
        <Text style={styles.subtitle}>AllertApp · Bài 3 - BT01</Text>

        <View style={styles.buttonGroup}>
          <TouchableOpacity
            style={[styles.button, styles.saveButton]}
            onPress={handleSave}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Lưu thông tin</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.deleteButton]}
            onPress={handleDelete}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Xóa dữ liệu</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.exitButton]}
            onPress={handleExit}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Thoát</Text>
          </TouchableOpacity>
        </View>

        <View
          style={[
            styles.resultBox,
            { borderLeftColor: getAccentColor(), borderLeftWidth: 6 },
          ]}
        >
          <Text style={styles.resultLabel}>KẾT QUẢ THAO TÁC</Text>
          <Text style={styles.resultText}>{statusMessage}</Text>
          {sessionEnded && (
            <Text style={styles.sessionNote}>
              Phiên làm việc đã kết thúc.
            </Text>
          )}
        </View>
      </View>

      <Modal
        visible={confirmVisible}
        transparent
        animationType="fade"
        onRequestClose={() => {
          setConfirmVisible(false);
          confirmConfig.onCancel?.();
        }}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>{confirmConfig.title}</Text>
            <Text style={styles.modalMessage}>{confirmConfig.message}</Text>
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.modalBtn, styles.cancelBtn]}
                onPress={() => {
                  setConfirmVisible(false);
                  confirmConfig.onCancel?.();
                }}
              >
                <Text style={styles.cancelText}>Hủy bỏ</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.modalBtn,
                  { backgroundColor: confirmConfig.confirmColor },
                ]}
                onPress={() => {
                  setConfirmVisible(false);
                  confirmConfig.onConfirm?.();
                }}
              >
                <Text style={styles.confirmText}>
                  {confirmConfig.confirmText}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 24,
  },
  buttonGroup: {
    gap: 12,
  },
  button: {
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveButton: {
    backgroundColor: '#16A34A',
  },
  deleteButton: {
    backgroundColor: '#C2410C',
  },
  exitButton: {
    backgroundColor: '#4B5563',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  resultBox: {
    marginTop: 24,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#E5E7EB',
  },
  resultLabel: {
    fontSize: 13,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  resultText: {
    fontSize: 15,
    color: '#1F2937',
  },
  sessionNote: {
    fontSize: 12,
    color: '#92400E',
    marginTop: 8,
    fontStyle: 'italic',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalCard: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  modalMessage: {
    fontSize: 15,
    color: '#374151',
    marginBottom: 20,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  modalBtn: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  cancelBtn: {
    backgroundColor: '#E5E7EB',
  },
  confirmText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  cancelText: {
    color: '#111827',
    fontWeight: '600',
  },
});