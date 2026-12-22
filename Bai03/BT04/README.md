# ProfileApp — Bài tập 4 (`Bt04`)

- **Sinh viên:** A Nguyên — Lớp `CD_CNTT18B`
- **Ngành / Trường:** Công nghệ thông tin — Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
- **Tên bài nộp:** `ProfileApp`
- **Đường dẫn GitHub:** `React-Native/Bai03/Bt04`
- **Link Expo:** https://snack.expo.dev/@nguyen2006/profileapp?platform=web

## Chức năng
- Form nhập mã sinh viên, họ tên, lớp, email và sở thích.
- Kiểm tra dữ liệu bắt buộc và định dạng email trước khi lưu.
- Lưu, tự động đọc lại khi mở app, cập nhật và xóa hồ sơ qua `AsyncStorage`.
- Hộp thoại xác nhận trước khi xóa (`Alert.alert` trên mobile, `window.confirm` trên web).
- Tách thẻ hiển thị hồ sơ thành `components/ProfileCard.js`.

## Các dòng code chính
- Đọc dữ liệu khi khởi động: `AsyncStorage.getItem(STORAGE_KEY)` trong `useEffect`.
- Lưu / cập nhật: `AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(payload))`.
- Xóa sau xác nhận: `AsyncStorage.removeItem(STORAGE_KEY)`.

## Hình ảnh sự thay đổi giao diện
- Form trống / chưa có hồ sơ: `![Form trong](./screenshots/empty-form.png)`
- Báo lỗi khi thiếu dữ liệu bắt buộc: `![Loi validate](./screenshots/validation-error.png)`
- Hồ sơ đã lưu và hiển thị qua `ProfileCard`: `![Ho so da luu](./screenshots/saved-profile.png)`
- Hộp thoại xác nhận trước khi xóa: `![Xac nhan xoa](./screenshots/delete-confirm.png)`
