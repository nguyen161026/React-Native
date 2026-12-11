# Bài tập 04: Xây dựng ứng dụng nhiều màn hình (MultiScreenApp)

- **Sinh viên thực hiện:** A Nguyên
- **Lớp:** CD_CNTT18B
- **Ngành:** Công nghệ thông tin – Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
- **Link ứng dụng Expo Snack:** https://snack.expo.dev/@nguyen2006/multiscreenapp *(Thay bằng link Snack của bạn)*

---

## 1. Cấu trúc màn hình và điều hướng

- **`HomeScreen.js`**: Màn hình trang chủ hiển thị lời chào, thông tin sinh viên và nút chuyển sang danh sách.
- **`ListScreen.js`**: Màn hình danh sách hiển thị các mục bằng `FlatList`; khi chọn một mục sẽ truyền dữ liệu qua `navigation.navigate('Detail', { item })`.
- **`DetailScreen.js`**: Màn hình chi tiết nhận dữ liệu qua `route.params`, hiển thị thông tin đầy đủ và hỗ trợ quay lại bằng nút quay lại của Stack hoặc nút **← Quay lại danh sách** (`navigation.goBack()`).
- **`ProfileScreen.js`**: Màn hình cá nhân trong **Bottom Tab Navigation** cùng `Trang chủ` và `Danh sách`.

---

## 2. Các dòng code chính và sự thay đổi giao diện

### Điều hướng Tab & Stack trong `App.js`
- **Code chính:** Kết hợp `createBottomTabNavigator()` (3 tab: `Trang chủ`, `Danh sách`, `Cá nhân`) và `createNativeStackNavigator()` (`List` -> `Detail`).
- **Hình ảnh kết quả:** *(Chèn ảnh chụp màn hình thanh Tab dưới cùng và thanh header Stack khi vào chi tiết)*

### Truyền dữ liệu & Nút quay lại (`ListScreen.js` & `DetailScreen.js`)
- **Code chính:** `navigation.navigate('Detail', { item })` ở `ListScreen.js`, `const { item } = route.params;` và `navigation.goBack()` ở `DetailScreen.js`.
- **Hình ảnh kết quả:** *(Chèn ảnh chụp màn hình `HomeScreen`, `ListScreen` và `DetailScreen` trước/sau khi nhấn chọn mục và quay lại)*
