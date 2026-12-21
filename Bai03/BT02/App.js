import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Keyboard,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';

export default function App() {
  const [inputText, setInputText] = useState('');
  const [copiedText, setCopiedText] = useState('');
  const [feedback, setFeedback] = useState('Chưa có thao tác nào được thực hiện.');
  const [feedbackType, setFeedbackType] = useState('neutral'); // 'neutral' | 'success' | 'warning' | 'danger'

  // 1. Sao chép nội dung + tự động ẩn bàn phím + kiểm tra rỗng
  const handleCopy = async () => {
    Keyboard.dismiss();

    if (!inputText.trim()) {
      setFeedback('Vui lòng nhập nội dung trước khi sao chép!');
      setFeedbackType('warning');
      return;
    }

    await Clipboard.setStringAsync(inputText);
    setFeedback(`Đã sao chép ${inputText.length} ký tự vào Clipboard.`);
    setFeedbackType('success');
  };

  // 2. Dán nội dung từ Clipboard và hiển thị
  const handlePaste = async () => {
    const clipboardContent = await Clipboard.getStringAsync();

    if (!clipboardContent) {
      setCopiedText('');
      setFeedback('Clipboard hiện đang trống, không có nội dung để dán.');
      setFeedbackType('warning');
      return;
    }

    setCopiedText(clipboardContent);
    setInputText(clipboardContent);
    setFeedback(`Đã dán ${clipboardContent.length} ký tự từ Clipboard.`);
    setFeedbackType('success');
  };

  // 3. Xóa nội dung đang nhập và vùng hiển thị đã dán
  const handleClear = () => {
    Keyboard.dismiss();
    setInputText('');
    setCopiedText('');
    setFeedback('Đã xóa nội dung nhập và kết quả dán.');
    setFeedbackType('danger');
  };

  const getFeedbackStyle = () => {
    switch (feedbackType) {
      case 'success':
        return styles.feedbackSuccess;
      case 'warning':
        return styles.feedbackWarning;
      case 'danger':
        return styles.feedbackDanger;
      default:
        return styles.feedbackNeutral;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.card}>
        <Text style={styles.title}>Ứng dụng sao chép văn bản</Text>
        <Text style={styles.subtitle}>ClipboardApp · Bài 3 - BT02</Text>

        <Text style={styles.label}>Nhập nội dung văn bản</Text>
        <TextInput
          style={styles.textInput}
          placeholder="Nhập nội dung cần sao chép..."
          placeholderTextColor="#9CA3AF"
          multiline
          numberOfLines={4}
          value={inputText}
          onChangeText={(text) => {
            setInputText(text);
            if (feedbackType === 'warning') {
              setFeedback('Đang nhập nội dung...');
              setFeedbackType('neutral');
            }
          }}
          textAlignVertical="top"
        />

        <View style={styles.counterRow}>
          <Text style={styles.counterText}>
            Số ký tự: <Text style={styles.counterBold}>{inputText.length}</Text>
          </Text>
          {inputText.trim().length === 0 && (
            <Text style={styles.emptyHint}>Chưa có nội dung</Text>
          )}
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, styles.copyButton]}
            onPress={handleCopy}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Sao chép</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.pasteButton]}
            onPress={handlePaste}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Dán</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.clearButton]}
            onPress={handleClear}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Xóa</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.feedbackBox, getFeedbackStyle()]}>
          <Text style={styles.boxLabel}>TRẠNG THÁI</Text>
          <Text style={styles.feedbackText}>{feedback}</Text>
        </View>

        <View style={styles.pastedBox}>
          <Text style={styles.boxLabel}>NỘI DUNG ĐÃ DÁN TỪ CLIPBOARD</Text>
          <Text style={styles.pastedText}>
            {copiedText ? copiedText : '(Chưa có nội dung được dán)'}
          </Text>
        </View>
      </View>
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
    padding: 22,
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
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: '#111827',
    backgroundColor: '#F9FAFB',
    minHeight: 110,
  },
  counterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 16,
  },
  counterText: {
    fontSize: 13,
    color: '#4B5563',
  },
  counterBold: {
    fontWeight: '700',
    color: '#111827',
  },
  emptyHint: {
    fontSize: 12,
    color: '#D97706',
    fontWeight: '600',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  button: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
  },
  copyButton: {
    backgroundColor: '#16A34A',
  },
  pasteButton: {
    backgroundColor: '#2563EB',
  },
  clearButton: {
    backgroundColor: '#DC2626',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  feedbackBox: {
    marginTop: 18,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  feedbackNeutral: {
    backgroundColor: '#F9FAFB',
    borderColor: '#D1D5DB',
  },
  feedbackSuccess: {
    backgroundColor: '#F0FDF4',
    borderColor: '#86EFAC',
  },
  feedbackWarning: {
    backgroundColor: '#FFFBEB',
    borderColor: '#FCD34D',
  },
  feedbackDanger: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FCA5A5',
  },
  boxLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: '#374151',
    marginBottom: 4,
    letterSpacing: 0.4,
  },
  feedbackText: {
    fontSize: 14,
    color: '#111827',
  },
  pastedBox: {
    marginTop: 12,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#EEF2FF',
    borderLeftWidth: 5,
    borderLeftColor: '#2563EB',
  },
  pastedText: {
    fontSize: 14,
    color: '#1E3A8A',
    marginTop: 2,
  },
});