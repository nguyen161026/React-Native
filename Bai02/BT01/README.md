# Bài 2 - Bt01: Xây dựng giao diện ứng dụng với React Native (`MyApp_V2`)

## 1. Thông tin bài nộp và tổng quan dự án

- **Bài thực hành:** Bài tập 1: Thiết kế giao diện — Bài 2: Xây dựng giao diện ứng dụng với React Native (Tối đa 10.0 điểm)
- **Tên bài nộp trên Expo Snack:** `MyApp_V2`
- **Link ứng dụng Expo:** (https://snack.expo.dev/@nguyen2006/myapp_v2) *(cập nhật link thật của bạn sau khi lưu project trên Expo Snack)*
- **Repository & đường dẫn nộp bài trên GitHub:** `React-Native/Bai02/Bt01/`
- **Chủ đề ứng dụng:** **Nha Trang Guide** — Khám phá du lịch biển đảo, di tích lịch sử, địa điểm check-in và ẩm thực đặc sản tại Nha Trang - Khánh Hòa.
- **Ngôn ngữ & công nghệ sử dụng:** React Native (`useState`, `StyleSheet`, `SafeAreaView`, `View`, `Text`, `TextInput`, `ScrollView`, `TouchableOpacity`, `Modal`, `ImageBackground`, `StatusBar`), chạy trên nền tảng Expo Snack.

### 1.1. Ý tưởng thiết kế giao diện
Giao diện được xây dựng theo hướng hiện đại, trực quan và bám sát chủ đề Nha Trang - Khánh Hòa:
- **Hình nền và lớp phủ tương phản:** Sử dụng ảnh nền biển đảo thông qua `ImageBackground` kết hợp lớp `overlay` màu xanh biển đậm bán trong suốt (`rgba(8, 28, 42, 0.58)`) giúp chữ trắng, chữ xanh ngọc (`#7dd3fc`) và điểm đánh giá vàng (`#fde047`) nổi bật, dễ đọc trên thiết bị di động.
- **Hiệu ứng kính mờ (`Glassmorphism`):** Các khối thẻ địa điểm (`card`), thanh tìm kiếm (`searchBox`), nút thống kê (`badgeBtn`) và thẻ danh mục (`chip`) sử dụng nền bán trong suốt `rgba(255, 255, 255, 0.14)` cùng đường viền mảnh `rgba(255, 255, 255, 0.24)` và bo góc lớn (`borderRadius` từ `14` đến `20`).
- **Phân chia component rõ ràng:** Tách giao diện thành component cha `App.js` và các component con trong thư mục `components/` (`HeaderBar.js`, `FilterChips.js`, `PlaceCard.js`, `DetailModal.js`), dùng chung bộ style từ `styles.js`.

### 1.2. Mục tiêu bài thực hành
1. Tạo cấu trúc lưu trữ gọn gàng trên GitHub tại `React-Native/Bai02/Bt01/` kèm file `README.md` mô tả đầy đủ.
2. Cung cấp link ứng dụng Expo Snack được đặt tên đúng **`MyApp_V2`**.
3. Trình bày rõ ràng mã nguồn và sự thay đổi giao diện của:
   - Từng thành phần bên trong component (`View`, `Text`, `TextInput`, `TouchableOpacity`, `Modal`, style động, nội dung động, render có điều kiện).
   - Các component con khi nhận `props` và phản hồi sự kiện từ người dùng.
4. Chuẩn bị sẵn vị trí lưu ảnh chụp màn hình trong thư mục `images/` để minh chứng trực quan cho từng trạng thái giao diện.

### 1.3 hình ảnh



## 2. Cấu trúc thư mục trên GitHub

Trên GitHub, bạn tạo repository chính `React-Native`, bên trong tạo cây thư mục `Bai02/Bt01/` như sau:

```text
React-Native/
└── Bai02/
    └── Bt01/
        ├── README.md
        ├── App.js
        ├── styles.js
        ├── components/
        │   ├── HeaderBar.js
        │   ├── FilterChips.js
        │   ├── PlaceCard.js
        │   └── DetailModal.js
        └── images/
            ├── state-default.png
            ├── state-selected.png
            └── state-modal.png
