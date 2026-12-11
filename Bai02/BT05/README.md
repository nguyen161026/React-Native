# Bài tập 05: Thiết kế giao diện có hiệu ứng động (AnimateApp)

- **Sinh viên thực hiện:** A Nguyên
- **Lớp:** CD_CNTT18B
- **Ngành:** Công nghệ thông tin – Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
- **Link ứng dụng Expo Snack:** https://snack.expo.dev/@nguyen2006/-animateapp*(Thay bằng link Snack của bạn)*

---

## 1. Cấu trúc các Component đã tách

1. **`components/ProgressCard.js`**: Thẻ hiển thị mục tiêu rèn luyện, số phút hiện tại/mục tiêu và thanh tiến độ chạy mượt bằng `Animated.timing` + `interpolate`.
2. **`components/ActionButton.js`**: Nút bắt đầu có hiệu ứng co giãn (`scale`) bằng `Animated.spring` khi nhấn (`onPressIn` / `onPressOut`) và cập nhật thêm tiến độ.
3. **`components/AnimatedMessage.js`**: Thông báo hoàn thành xuất hiện có hiệu ứng phóng to (`scale`), hiện dần (`opacity`) và trượt nhẹ (`translateY`) bằng `Animated.parallel` khi đạt 100% mục tiêu.

---

## 2. Các dòng code chính và sự thay đổi giao diện

### Thành phần 1: `ProgressCard` (Thanh tiến độ động)
- **Code chính:** `Animated.timing(widthAnim, { toValue: percent, duration: 500, useNativeDriver: false })` kết hợp `interpolate` đổi giá trị `0..100` sang `'0%'..'100%'`.
- **Hình ảnh kết quả:** *(Chèn ảnh chụp màn hình thẻ tiến độ trước và sau khi tăng phút vào đây)*

### Thành phần 2: `ActionButton` (Nút bắt đầu tương tác)
- **Code chính:** `Animated.spring(scaleAnim, { toValue: 0.94, useNativeDriver: true })` khi chạm và trả về `1` khi thả tay.
- **Hình ảnh kết quả:** *(Chèn ảnh chụp màn hình nút bắt đầu khi thao tác vào đây)*

### Thành phần 3: `AnimatedMessage` (Thông báo hoàn thành phóng to & xuất hiện)
- **Code chính:** `Animated.parallel([Animated.timing(opacityAnim, ...), Animated.spring(scaleAnim, ...), Animated.timing(translateYAnim, ...)])` kích hoạt khi `minutes >= targetMinutes`.
- **Hình ảnh kết quả:** *(Chèn ảnh chụp màn hình thông báo hoàn thành khi đạt 100% mục tiêu vào đây)*
