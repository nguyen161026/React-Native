export const STORAGE_KEY = '@my_settings_v1';

export const DEFAULT_SETTINGS = {
  fullName: 'A Nguyên',
  email: 'anguyen.cdcntt18b@example.com',
  language: 'vi',
  fontSize: 'medium',
  darkMode: false,
  notificationsEnabled: true,
};

export const FONT_SCALE_MAP = {
  small: 14,
  medium: 16,
  large: 20,
};

export const THEMES = {
  light: {
    bg: '#f2f5f8',
    card: '#ffffff',
    text: '#111827',
    muted: '#6b7280',
    border: '#e5e7eb',
    primary: '#2563eb',
    danger: '#dc2626',
  },
  dark: {
    bg: '#0f172a',
    card: '#1e293b',
    text: '#f8fafc',
    muted: '#94a3b8',
    border: '#334155',
    primary: '#3b82f6',
    danger: '#ef4444',
  },
};

export const COPY = {
  vi: {
    title: 'Cài đặt cá nhân',
    subtitle: 'CD_CNTT18B · Lưu tự động bằng AsyncStorage',
    fullName: 'Họ và tên',
    email: 'Email',
    language: 'Ngôn ngữ',
    fontSize: 'Cỡ chữ',
    small: 'Nhỏ',
    medium: 'Vừa',
    large: 'Lớn',
    darkMode: 'Giao diện tối (Dark Mode)',
    notifications: 'Bật thông báo',
    reset: 'Khôi phục mặc định',
    resetTitle: 'Xác nhận đặt lại',
    resetMessage: 'Bạn có chắc muốn khôi phục toàn bộ cài đặt về mặc định?',
    cancel: 'Hủy',
    confirm: 'Đặt lại',
    savedBadge: 'Đã lưu',
    previewText: 'Xem trước nội dung hiển thị theo cỡ chữ và giao diện hiện tại.',
  },
  en: {
    title: 'My Settings',
    subtitle: 'CD_CNTT18B · Auto-saved with AsyncStorage',
    fullName: 'Full Name',
    email: 'Email',
    language: 'Language',
    fontSize: 'Font Size',
    small: 'Small',
    medium: 'Medium',
    large: 'Large',
    darkMode: 'Dark Mode',
    notifications: 'Enable Notifications',
    reset: 'Reset to Default',
    resetTitle: 'Confirm Reset',
    resetMessage: 'Are you sure you want to restore all settings to default?',
    cancel: 'Cancel',
    confirm: 'Reset',
    savedBadge: 'Saved',
    previewText: 'Live preview using the selected font size and color theme.',
  },
};