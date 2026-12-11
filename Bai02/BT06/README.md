# Bài tập 06: Ứng dụng quản lý thời khóa biểu cá nhân (ScheduleApp)

- **Sinh viên thực hiện:** A Nguyên
- **Lớp:** CD_CNTT18B
- **Ngành:** Công nghệ thông tin – Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
- **Link ứng dụng Expo Snack:** https://snack.expo.dev/@nguyen2006/scheduleapp *(Thay bằng link Snack của bạn)*

---

## 1. Cấu trúc Component & Chức năng

- **`components/Header.js`**: Hiển thị tên ứng dụng `ScheduleApp`, tên sinh viên `A Nguyên` và lớp `CD_CNTT18B`.
- **`components/DaySelector.js`**: Hiển thị 7 ngày trong tuần (`T2` – `CN`) theo hàng ngang (`flexDirection: 'row'`), cập nhật ngày đang chọn qua `onSelectDay`.
- **`components/ScheduleCard.js`**: Hiển thị lịch học gồm tên môn, giờ học, phòng học, giảng viên và màu sắc phân biệt từng môn học (`borderLeftColor` và badge màu).
- **`App.js`**: Quản lý state `selectedDay`, lọc lịch học theo ngày và hiển thị thông báo thân thiện khi ngày được chọn không có lịch học (ví dụ tab `CN`).

---

## 2. Các dòng code chính và sự thay đổi giao diện

### Thành phần 1: Thanh chọn 7 ngày (`DaySelector`)
- **Code chính:** Duyệt mảng `DAYS` (7 ngày) bằng `map()` trong `View` ngang, đổi nền sang `#1E3A8A` khi `day.key === selectedDay`.
- **Hình ảnh kết quả:** *(Chèn ảnh chụp màn hình 7 ngày trong tuần trước và sau khi bấm chọn ngày vào đây)*

### Thành phần 2: Thẻ lịch học phân biệt màu sắc (`ScheduleCard`)
- **Code chính:** Truyền `item.color` để tô viền trái (`borderLeftColor`) và huy hiệu giờ học (`backgroundColor`) cho từng môn.
- **Hình ảnh kết quả:** *(Chèn ảnh chụp màn hình danh sách các môn học có màu khác nhau vào đây)*

### Thành phần 3: Trạng thái ngày không có lịch học
- **Code chính:** Kiểm tra `daySchedules.length > 0`; nếu rỗng sẽ hiển thị khối `emptyBox` thông báo không có lịch học.
- **Hình ảnh kết quả:** *(Chèn ảnh chụp màn hình khi chọn ngày Chủ Nhật `CN` hiển thị thông báo không có lịch học vào đây)*
