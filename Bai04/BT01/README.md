# Bài 4 — Bài tập 1: Ứng dụng cài đặt cá nhân (`SettingsApp`)

- **Môn học / Học phần:** Cơ sở dữ liệu và lưu trữ trên thiết bị di động (Bài 4 — Tối đa 10.0 điểm)
- **Sinh viên thực hiện:** A Nguyên — Lớp `CD_CNTT18B` — Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
- **Tên bài nộp Expo:** `SettingsApp`
- **Link ứng dụng Expo:**https://snack.expo.dev/@nguyen2006/settingsapp?platform=android

---

## 1. Mục tiêu & Yêu cầu đáp ứng

| STT | Yêu cầu đề bài | Trạng thái | Thành phần xử lý |
| :--- | :--- | :---: | :--- |
| 1 | Giao diện cài đặt họ tên, email, ngôn ngữ, cỡ chữ | Đạt | `ProfileSection`, `AppearanceSection` |
| 2 | Chuyển đổi giao diện sáng / tối (Light / Dark Mode) | Đạt | `THEMES`, `Switch` trong `AppearanceSection` |
| 3 | Bật / tắt tùy chọn thông báo bằng `Switch` | Đạt | `Switch` trong `AppearanceSection` |
| 4 | Lưu toàn bộ cấu hình bằng `AsyncStorage` | Đạt | `useSettingsStorage` (`persistSettings`) |
| 5 | Tự động khôi phục cấu hình khi mở lại ứng dụng | Đạt | `useSettingsStorage` (`useEffect` + `getItem`) |
| 6 | Khôi phục cài đặt mặc định | Đạt | `resetSettings` + `DEFAULT_SETTINGS` |
| 7 | Hộp thoại xác nhận trước khi đặt lại cấu hình | Đạt | `ConfirmResetModal` |

---

## 2. Cấu trúc thư mục dự án

```text
Bt01/
├── App.js
├── package.json
├── README.md
├── assets/
│   ├── light.png
│   ├── dark.png
│   └── reset-modal.png
├── constants/
│   └── settings.js
├── hooks/
│   └── useSettingsStorage.js
└── components/
    ├── ProfileSection.js
    ├── AppearanceSection.js
    └── ConfirmResetModal.js
