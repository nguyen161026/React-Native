# Bài tập 07: Ứng dụng đặt lịch dịch vụ (BookingApp)

- **Sinh viên thực hiện:** A Nguyên
- **Lớp:** CD_CNTT18B
- **Ngành:** Công nghệ thông tin – Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
- **Link ứng dụng Expo Snack:** https://snack.expo.dev/@nguyen2006/bookingapp *(Thay bằng link Snack của bạn)*

---

## 1. Cấu trúc Màn hình & Component

### Màn hình (`screens/`)
- **`HomeScreen.js`**: Banner giới thiệu và danh sách dịch vụ (tên, ảnh, thời lượng, giá).
- **`ServiceDetailScreen.js`**: Xem chi tiết dịch vụ và chuyển sang màn hình đặt lịch.
- **`BookingScreen.js`**: Nhập tên khách hàng (`TextInput`), chọn ngày (`DateSelector`), chọn giờ (`TimeSlot`), nút **Xác nhận** và **Quay lại**.
- **`ConfirmationScreen.js`**: Hiển thị tóm tắt lịch hẹn (`BookingSummary`), nút **Thay đổi lịch hẹn** và về trang chủ.

### Component (`components/`)
- **`ServiceCard.js`**, **`DateSelector.js`**, **`TimeSlot.js`**, **`BookingSummary.js`** nhận dữ liệu qua `props` và dùng `Pressable` / `useState`.

---

## 2. Các dòng code chính và sự thay đổi giao diện

### Chọn dịch vụ & Xem chi tiết (`ServiceCard` & `ServiceDetailScreen`)
- **Code chính:** `onPress={() => navigation.navigate('ServiceDetail', { service })}` truyền object `service` qua tham số điều hướng.
- **Hình ảnh kết quả:** *(Chèn ảnh chụp màn hình Trang chủ và Chi tiết dịch vụ vào đây)*

### Nhập khách hàng, chọn ngày/giờ & Xác nhận (`BookingScreen` & `ConfirmationScreen`)
- **Code chính:** Quản lý `customerName`, `selectedDate`, `selectedSlot` bằng `useState`; bấm **Xác nhận** chuyển sang `Confirmation`; bấm **Thay đổi lịch hẹn** quay lại `Booking` kèm `initialBooking`.
- **Hình ảnh kết quả:** *(Chèn ảnh chụp màn hình Đặt lịch, Xác nhận và khi bấm Thay đổi lịch hẹn vào đây)*
