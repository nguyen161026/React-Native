# Bài tập 02: Thiết kế trang chủ ứng dụng học tập (LearningApp)

- **Sinh viên thực hiện:** A Nguyên
- **Lớp:** CD_CNTT18B
- **Ngành:** Công nghệ thông tin – Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
- **Link ứng dụng Expo Snack:** https://snack.expo.dev/@nguyen2006/-learningapp *(Thay bằng link Snack của bạn)*

---

## 1. Cấu trúc các Component đã tách

Ứng dụng được tổ chức thành 4 component độc lập trong thư mục `components/`:

1. **`Header.js`**: Hiển thị lời chào, avatar viết tắt, họ tên sinh viên, lớp và tên trường.
2. **`StatCard.js`**: Thẻ hiển thị các chỉ số thống kê khóa học (Số môn đang học, Hoàn thành, Điểm trung bình) nhận dữ liệu qua `props`.
3. **`CourseCard.js`**: Hiển thị từng môn học kèm giảng viên, số bài đã học và thanh tiến độ (`progress bar`).
4. **`BottomMenu.js`**: Thanh điều hướng giả lập ở đáy màn hình, có trạng thái chuyển đổi tab bằng `useState`.

---

## 2. Minh họa code và sự thay đổi giao diện

### Thành phần 1: `Header`
- **Code chính:** Sử dụng `View` bo góc dưới (`borderBottomLeftRadius: 24`), hiển thị thông tin động truyền từ `App.js`.
- **Hình ảnh kết quả:** *(Chèn ảnh chụp màn hình phần Header vào đây)*

### Thành phần 2: `StatCard`
- **Code chính:** Sử dụng Flexbox (`flex: 1`, `flexDirection: 'row'`) để chia đều 3 thẻ thống kê trên cùng một hàng ngang.
- **Hình ảnh kết quả:** *(Chèn ảnh chụp màn hình 3 thẻ thống kê vào đây)*

### Thành phần 3: `CourseCard`
- **Code chính:** Dùng `map()` trong `App.js` để render danh sách môn học, thanh tiến độ thay đổi độ rộng theo `%` (`width: `${progress}%``).
- **Hình ảnh kết quả:** *(Chèn ảnh chụp màn hình danh sách môn học vào đây)*

### Thành phần 4: `BottomMenu` & Giao diện tổng thể
- **Code chính:** Dùng `useState('Trang chủ')` để đổi màu chữ sang xanh đậm (`#1E3A8A`) khi người dùng chạm vào từng tab.
- **Hình ảnh giao diện hoàn chỉnh:** *(Chèn ảnh chụp toàn màn hình ứng dụng LearningApp vào đây)*
