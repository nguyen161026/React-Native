# Bài tập 1: Ứng dụng xác nhận thao tác (AllertApp)

- **Sinh viên:** A Nguyên — Lớp `CD_CNTT18B`
- **Ngành / Trường:** Công nghệ thông tin — Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
- **Học phần:** Bài 3 — Sử dụng các API (React Native)
- **Link ứng dụng Expo (Snack / Expo Go):https://snack.expo.dev/@nguyen2006/-allertapp?platform=web
- **Cấu trúc nộp bài:** `React-Native / Bai03 / Bt01 / Readme.md`

---

## 1. Mục tiêu & Yêu cầu
- Thiết kế giao diện có tiêu đề và 3 nút: **Lưu thông tin**, **Xóa dữ liệu**, **Thoát**.
- Khi nhấn **Lưu thông tin**: hiển thị thông báo thành công (`Alert.alert` trên iOS/Android, `window.alert` trên Web) và cập nhật khung **KẾT QUẢ THAO TÁC**.
- Khi nhấn **Xóa dữ liệu**: hiển thị hộp thoại xác nhận (`Modal`) với hai lựa chọn **Hủy bỏ** và **Đồng ý**, cập nhật trạng thái tương ứng.
- Khi nhấn **Thoát**: hiển thị hộp thoại xác nhận kết thúc phiên làm việc (**Hủy bỏ** / **Đồng ý**), cập nhật trạng thái phiên làm việc.
- Hiển thị kết quả lựa chọn của người dùng trực tiếp trên giao diện.

---

## 2. Các thành phần & luồng xử lý chính trong `App.js`

### 2.1. Quản lý state & hộp thoại xác nhận (`Modal`)
```jsx
const [statusMessage, setStatusMessage] = useState(
  'Chưa có thao tác nào được thực hiện.'
);
const [statusType, setStatusType] = useState('neutral'); // 'neutral' | 'success' | 'danger' | 'warning'
const [sessionEnded, setSessionEnded] = useState(false);

const [confirmVisible, setConfirmVisible] = useState(false);
const [confirmConfig, setConfirmConfig] = useState({
  title: '',
  message: '',
  confirmText: 'Đồng ý',
  confirmColor: '#16A34A',
  onConfirm: null,
  onCancel: null,
});
```

### 2.2. Xử lý sự kiện 3 nút bấm
```jsx
// 1. Lưu thông tin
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
      { text: 'OK', style: 'default', onPress: applySavedState },
    ]);
  }
};

// 2. Xóa dữ liệu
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

// 3. Thoát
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
```

### 2.3. Màu sắc theo trạng thái (`getAccentColor`)
- `success`: `#16A34A` (xanh lá — Lưu thông tin)
- `danger`: `#DC2626` (đỏ — Xóa dữ liệu)
- `warning`: `#D97706` (vàng cam — Thoát phiên)
- `neutral`: `#6B7280` (xám — Hủy bỏ / mặc định)

---

## 3. Hình ảnh sự thay đổi giao diện & component

> Lưu các file ảnh vào thư mục `assets/` ngay trong `Bt01` đúng theo tên file bên dưới để GitHub hiển thị đầy đủ.

| Trạng thái | Component thay đổi | Ảnh minh họa |
| :--- | :--- | :--- |
| Giao diện ban đầu | `SafeAreaView`, `Text`, `TouchableOpacity`, khung kết quả mặc định (`neutral`) | ![Giao diện chính](./assets/Giao-dien-chinh.png) |
| Nhấn **Lưu thông tin** (trạng thái khung) | Khung `KẾT QUẢ THAO TÁC` viền xanh lá (`success`) | ![Lưu thông tin](./assets/luu-thong-tin.png) |
| Kết quả sau khi **Lưu thông tin** | Cập nhật nội dung & trạng thái lưu thông tin | ![Kết quả lưu thông tin](./assets/ket-qua-luu-thong-tin.png) |
| Hộp thoại **Xóa dữ liệu** | `Modal` 2 nút (**Hủy bỏ** / **Đồng ý** đỏ) | ![Xóa dữ liệu](./assets/xoa-du-lieu.png) |
| Kết quả **Xóa dữ liệu** | Khung kết quả viền đỏ (`Đồng ý — Dữ liệu đã được xóa`) | ![Kết quả xóa](./assets/ket-qua-xoa.png) |
| Hộp thoại **Thoát** | `Modal` 2 nút (**Hủy bỏ** / **Đồng ý** cam) | ![Thoát](./assets/thoat.png) |
| Kết quả **Thoát** | Khung kết quả viền vàng cam (`Phiên làm việc đã kết thúc`) | ![Kết quả thoát](./assets/ket-qua-thoat.png) |

---

## 4. Hướng dẫn chạy thử
```bash
npx expo start
```
Quét mã QR bằng **Expo Go** (iOS/Android) hoặc mở trên trình duyệt (Web).
