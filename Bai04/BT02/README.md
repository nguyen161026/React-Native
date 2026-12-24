# NotebookApp - Bài tập 2 (Bài 4)

- Tên bài nộp: **NotebookApp**
- Link ứng dụng Expo: https://snack.expo.dev/@nguyen2006/notebookapp?platform=android

## Chức năng đã thực hiện
- Thêm, sửa, xóa, tìm kiếm ghi chú (mã, tiêu đề, nội dung, danh mục, ngày cập nhật).
- Hiển thị danh sách bằng `FlatList`, lưu `notes.json` bằng `expo-file-system`.
- Đọc dữ liệu khi khởi động, xử lý tệp thiếu hoặc JSON lỗi.
- Sao lưu (`notes_backup.json`) và khôi phục dữ liệu, thống kê theo danh mục.

## Thay đổi giao diện & component
| Thành phần / Component | Thay đổi giao diện | Ảnh minh họa |
| --- | --- | --- |
| `CategoryStats` | Thanh chip danh mục kèm số lượng ghi chú, hỗ trợ lọc nhanh | `![CategoryStats](./img/categories.png)` |
| `NoteItem` | Thẻ ghi chú dạng kính mờ nhẹ, hiển thị mã, danh mục, nút Sửa/Xóa | `![NoteItem](./img/item.png)` |
| `NoteModal` | Modal nhập tiêu đề, nội dung và chọn danh mục | `![NoteModal](./img/modal.png)` |

## Mã nguồn chính
- `storage/notesStorage.js`
- `components/CategoryStats.js`
- `components/NoteItem.js`
- `components/NoteModal.js`
- `App.js`
