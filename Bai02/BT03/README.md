# Bài tập 03: Thiết kế danh sách sản phẩm có thể tái sử dụng (ProductApp)

- **Sinh viên thực hiện:** A Nguyên
- **Lớp:** CD_CNTT18B
- **Ngành:** Công nghệ thông tin – Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
- **Link ứng dụng Expo Snack:** https://snack.expo.dev/@nguyen2006/productapp *(Thay bằng link Snack của bạn)*

---

## 1. Tổng quan giải pháp

- Xây dựng giao diện cửa hàng thiết bị công nghệ với **6 sản phẩm** (tên, hình ảnh, giá, mô tả).
- Tách component tái sử dụng **`components/ProductCard.js`** nhận dữ liệu qua `props` (`product`, `onAdd`).
- Kết xuất danh sách bằng **`FlatList`** kết hợp `keyExtractor` và `renderItem`.

---

## 2. Các dòng code chính và sự thay đổi giao diện

### Thành phần 1: `ProductCard` (Layout thẻ ngang & định dạng giá)
- **Code chính:** Dùng `flexDirection: 'row'` để đặt ảnh bên trái (`92x92`, bo góc `10`) và thông tin bên phải; định dạng giá tiền bằng `toLocaleString('vi-VN') + 'đ'`.
- **Hình ảnh kết quả:** *(Chèn ảnh chụp màn hình 1 thẻ sản phẩm vào đây)*

### Thành phần 2: Danh sách `FlatList` & Tìm kiếm trong `App.js`
- **Code chính:** Sử dụng `<FlatList data={filteredProducts} keyExtractor={(item) => item.id} renderItem={({ item }) => <ProductCard product={item} onAdd={handleAdd} />} />` để cuộn mượt và tái sử dụng cùng một component cho toàn bộ 6 sản phẩm.
- **Hình ảnh kết quả:** *(Chèn ảnh chụp màn hình danh sách sản phẩm và kết quả lọc khi tìm kiếm vào đây)*

### Giao diện tổng thể `ProductApp`
- **Hình ảnh kết quả:** *(Chèn ảnh chụp toàn màn hình ứng dụng ProductApp trên Expo vào đây)*
