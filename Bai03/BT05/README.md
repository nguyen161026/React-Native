# DeviceStateApp — Bài tập 5 (`Bt05`)

- **Sinh viên:** A Nguyên — Lớp `CD_CNTT18B`
- **Ngành / Trường:** Công nghệ thông tin — Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
- **Tên bài nộp:** `DeviceStateApp`
- **Đường dẫn GitHub:** `React-Native/Bai03/Bt05`
- **Link Expo:** https://snack.expo.dev/@nguyen2006/-devicestateapp

## Chức năng
- Hiển thị trạng thái hoạt động hiện tại (`AppState`).
- Hiển thị trạng thái mạng và loại kết nối (`NetInfo`), đổi màu xanh `#16a34a` khi có mạng, đỏ `#dc2626` khi mất kết nối.
- Ghi nhận thời điểm chuyển sang background và quay lại foreground.
- Lưu và hiển thị lịch sử 5 sự kiện gần nhất qua `components/EventHistoryCard.js`.
- Hủy cả hai listener (`appSub.remove()` và `netSub()`) trong cleanup của `useEffect` khi component unmount.

## Các dòng code chính
- Lắng nghe vòng đời: `AppState.addEventListener('change', ...)`.
- Lắng nghe mạng: `NetInfo.addEventListener(...)`.
- Cắt danh sách 5 sự kiện: `[entry, ...prev].slice(0, 5)`.

## Hình ảnh sự thay đổi giao diện
- Có kết nối mạng (màu xanh): `![Online](./screenshots/online-state.png)`
- Mất kết nối mạng (màu đỏ): `![Offline](./screenshots/offline-state.png)`
- Nhật ký background / foreground: `![History](./screenshots/background-foreground-log.png)`
