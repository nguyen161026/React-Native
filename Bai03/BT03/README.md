# ScreenApp — Bài tập 3 (`Bt03`)

- **Sinh viên:** A Nguyên — Lớp `CD_CNTT18B`
- **Ngành / Trường:** Công nghệ thông tin — Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
- **Tên bài nộp:** `ScreenApp`
- **Đường dẫn GitHub:** `React-Native/Bai03/Bt03`
- **Link Expo Snack:** https://snack.expo.dev/@nguyen2006/screenapp

---

## 1. Mục tiêu & chức năng
- Nhận diện kích thước vùng hiển thị (`width × height`), tỉ lệ khung hình (`aspectRatio`), hướng màn hình (Dọc / Ngang), loại thiết bị và số cột tự động bằng `useWindowDimensions()`.
- Danh sách 6 sản phẩm đồ chơi xe máy gồm **Bánh căm**, **Bô**, **Dàn áo**, tách riêng thẻ sản phẩm tại `components/ProductCard.js`.
- Tìm kiếm theo tên, lọc theo danh mục, sắp xếp giá tăng/giảm.
- Yêu thích (`❤️`), giỏ hàng (tính tổng số món & tổng tiền, xóa giỏ), modal xem chi tiết sản phẩm.
- Chuyển đổi giao diện Sáng / Tối (`Dark Mode`).
- Chia lưới 3 cột ổn định bằng cách gom mảng theo từng hàng (`productRows`) kết hợp `flexDirection: 'row'`.

---

## 2. Cấu trúc thư mục
```text
Bt03/
├── App.js
├── README.md
├── components/
│   └── ProductCard.js
└── screenshots/
    ├── 3col-portrait.png
    ├── filter-search.png
    ├── detail-modal.png
    └── dark-mode.png
