# Bài tập 08: Ứng dụng khám phá địa điểm du lịch (TravellingApp)

- **Sinh viên thực hiện:** A Nguyên
- **Lớp:** CD_CNTT18B
- **Ngành:** Công nghệ thông tin – Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
- **Link ứng dụng Expo Snack:** https://snack.expo.dev/@nguyen2006/travellingapp *(Thay bằng link Snack của bạn)*

---

## 1. Hệ thống điều hướng & Component

### Điều hướng
- **Tab Navigation**: Chuyển giữa `Trang chủ`, `Yêu thích` và `Cá nhân`.
- **Drawer Navigation**: Mở menu điều hướng sang `Khám phá`, `Giới thiệu`, `Cài đặt` và `Liên hệ`.
- **Stack Navigation**: Khi nhấn vào một địa điểm sẽ mở màn hình chi tiết (`Detail`) có nút quay lại.

### Component bắt buộc
- `TravelHeader`, `DestinationCard`, `CategoryList`, `FavoriteCard`, `ProfileInfo` sử dụng `FlatList` và Flexbox.

---

## 2. Các dòng code chính và sự thay đổi giao diện

### Trang chủ, danh mục & 6 địa điểm (`TravelHeader`, `CategoryList`, `DestinationCard`)
- **Code chính:** Kết xuất 6 địa điểm bằng `FlatList`, lọc danh mục bằng `selectedCategory` và lưu yêu thích qua `onToggleFavorite`.
- **Hình ảnh kết quả:** *(Chèn ảnh chụp màn hình Trang chủ, banner và danh sách địa điểm vào đây)*

### Yêu thích, Cá nhân & Điều hướng Drawer/Stack (`FavoriteCard`, `ProfileInfo`, `App.js`)
- **Code chính:** Đồng bộ `favorites` giữa `HomeScreen`, `FavoritesScreen`, `DetailScreen` và `ProfileScreen`; cấu hình `Drawer.Navigator`, `Tab.Navigator` và `Stack.Navigator`.
- **Hình ảnh kết quả:** *(Chèn ảnh chụp màn hình Yêu thích, Cá nhân, Chi tiết địa điểm và Menu Drawer vào đây)*
