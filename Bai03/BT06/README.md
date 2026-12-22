# OfflineNoteApp

- **Sinh viên:** A Nguyên — Lớp `CD_CNTT18B` — Ngành Công nghệ thông tin, Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
- **Môn / Bài:** Bài 3 – Sử dụng API · Bài 6: Xây dựng ứng dụng quản lý ghi chú Offline
- **Expo Link:** https://snack.expo.dev/@nguyen2006/offlinenoteapp?platform=web
## API đã sử dụng
- `AsyncStorage`: Lưu danh sách ghi chú và bản nháp tự động.
- `AppState`: Tự động lưu nội dung đang soạn khi chuyển sang `background` / `inactive`.
- `Clipboard` (`expo-clipboard`): Sao chép và dán nội dung ghi chú.
- `Keyboard`: Ẩn bàn phím khi chạm ngoài vùng nhập hoặc lưu ghi chú.
- `PanResponder`: Vuốt trái để xóa, vuốt phải để đánh dấu quan trọng.
- `Alert`: Hộp thoại xác nhận trước khi xóa ghi chú.

## Thành phần & thay đổi giao diện
- `NoteCard`: Vuốt ngang (`translateX`) hiển thị hành động **Quan trọng** / **Xóa** (xem `./assets/list-swipe-left.png` và `./assets/swipe-right-alert.png`).
- `NoteEditorModal`: Hiển thị banner khôi phục bản nháp, thanh **Sao chép / Dán Clipboard**, chọn danh mục (`./assets/editor-draft.png`).
