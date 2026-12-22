# GPSApp

- **Sinh viên:** A Nguyên — Lớp `CD_CNTT18B` — Ngành Công nghệ thông tin, Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
- **Môn / Bài:** Bài 3 – Sử dụng các API · Bài 7: Xây dựng ứng dụng nhật ký hành trình GPS
- **Expo Link:** https://snack.expo.dev/@nguyen2006/gpsapp

## 1. Cấu trúc thư mục
- `App.js`: Quản lý quyền vị trí, theo dõi GPS theo `AppState`, tính quãng đường, lưu/xóa lịch sử và sao chép chia sẻ.
- `components/TripCard.js`: Hiển thị từng hành trình trong lịch sử kèm nút **Sao chép chia sẻ** và **Xóa**.
- `storage/tripStorage.js`: Đọc/ghi lịch sử hành trình qua `AsyncStorage`.
- `utils/geoUtils.js`: Tính khoảng cách Haversine (`calculateDistanceKm`), định dạng tọa độ và thời gian.
- `styles/theme.js`: Bảng màu giao diện glassmorphism.
- `assets/live-tracking.png` & `assets/history-permission-alert.png`: Ảnh minh họa giao diện.

## 2. API đã sử dụng
- `expo-location`: Xin quyền vị trí, đọc tọa độ hiện tại, độ chính xác, thời gian ghi nhận và theo dõi hành trình.
- `AsyncStorage`: Lưu trữ bền vững lịch sử hành trình trên thiết bị.
- `AppState`: Tạm dừng theo dõi khi ứng dụng rời trạng thái `active` và khôi phục khi quay lại nếu đang chạy hành trình.
- `Clipboard` (`expo-clipboard` + fallback Web): Sao chép tóm tắt hành trình.
- `Alert` & `Linking`: Xử lý từ chối quyền vị trí (hỗ trợ mở Cài đặt) và xác nhận xóa.

## 3. Hình ảnh thay đổi giao diện
- **Theo dõi GPS trực tiếp:**
  ![Màn hình theo dõi GPS trực tiếp](./assets/live-tracking.png)
- **Lịch sử hành trình & cảnh báo quyền vị trí:**
  ![Lịch sử hành trình và thông báo quyền vị trí](./assets/history-permission-alert.png)
