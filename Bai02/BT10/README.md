# Bài tập 10: Ứng dụng giỏ hàng mini với Redux (`ShoppingApp`)

- **Sinh viên:** A Nguyên
- **Lớp:** `CD_CNTT18B`
- **Ngành:** Công nghệ Thông tin — Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
- **Môn / Bài:** Bài 2 - Xây dựng giao diện ứng dụng với React Native
- **Tên ứng dụng Expo:** `ShoppingApp`
- **Link ứng dụng Expo (`ShoppingApp`):https://snack.expo.dev/@nguyen2006/shoppingapp
- **Đường dẫn GitHub:** `React-Native/Bai02/Bt10`

---

## 1. Mục tiêu bài thực hành
- Xây dựng ứng dụng mua sắm nhiều màn hình (`list`, `detail`, `cart`, `checkout`, `success`) bằng React Native.
- Sử dụng Redux (`@reduxjs/toolkit` và `react-redux`) quản lý trạng thái giỏ hàng xuyên suốt khi chuyển màn hình.
- Tách bạch giao diện thành 5 component bắt buộc: `ProductCard`, `ProductDetail`, `CartItem`, `CartBadge`, `CartSummary`.

---

## 2. Cấu trúc thư mục dự án

```text
Bt10/
├── App.js
├── data/
│   └── products.js
├── store/
│   ├── store.js
│   └── cartSlice.js
├── components/
│   ├── ProductCard.js
│   ├── ProductDetail.js
│   ├── CartItem.js
│   ├── CartBadge.js
│   └── CartSummary.js
├── screenshots/
│   ├── 01-product-list.png
│   ├── 02-product-detail.png
│   ├── 03-cart-items.png
│   ├── 04-cart-summary.png
│   ├── 05-checkout-screen.png
│   └── 06-order-success.png
└── README.md
