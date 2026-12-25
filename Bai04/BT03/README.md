# StudentApp — Ứng dụng Quản lý sinh viên (Bài tập 3 · Bài 4)

> **Môn học:** Lập trình thiết bị di động (React Native / Expo)  
> **Bài thực hành:** Bài 4 — Cơ sở dữ liệu và lưu trữ trên thiết bị di động · Bài tập 3: Ứng dụng quản lý sinh viên (`StudentApp`)  
> **Cấu trúc nộp bài:** `React-Native/Bai04/Bt03/Readme.md`  
> **Link ứng dụng Expo (Expo Snack / Expo Go):**https://snack.expo.dev/@nguyen2006/studentapp

---

## Mục lục

1. [Tổng quan dự án](#1-tổng-quan-dự-án)
2. [Thông tin sinh viên & repo nộp bài](#2-thông-tin-sinh-viên--repo-nộp-bài)
3. [Cấu trúc thư mục dự án](#3-cấu-trúc-thư-mục-dự-án)
4. [Yêu cầu bài thực hành & mức độ đáp ứng](#4-yêu-cầu-bài-thực-hành--mức-độ-đáp-ứng)
5. [Thiết kế cơ sở dữ liệu SQLite (Quan hệ 1–nhiều)](#5-thiết-kế-cơ-sở-dữ-liệu-sqlite-quan-hệ-1nhiều)
6. [Cài đặt & chạy ứng dụng](#6-cài-đặt--chạy-ứng-dụng)
7. [Kiến trúc & luồng dữ liệu](#7-kiến-trúc--luồng-dữ-liệu)
8. [Chi tiết mã nguồn từng thành phần](#8-chi-tiết-mã-nguồn-từng-thành-phần)
   - 8.1. `db/database.js`
   - 8.2. `components/ClassStats.js`
   - 8.3. `components/ClassModal.js`
   - 8.4. `components/StudentItem.js`
   - 8.5. `components/StudentModal.js`
   - 8.6. `App.js`
9. [Sự thay đổi giao diện & hình ảnh minh họa](#9-sự-thay-đổi-giao-diện--hình-ảnh-minh-họa)
10. [Kịch bản kiểm thử (Test Cases)](#10-kịch-bản-kiểm-thử-test-cases)
11. [Xử lý sự cố thường gặp (Troubleshooting)](#11-xử-lý-sự-cố-thường-gặp-troubleshooting)
12. [Hướng phát triển mở rộng](#12-hướng-phát-triển-mở-rộng)

---

## 1. Tổng quan dự án

**StudentApp** là ứng dụng quản lý sinh viên xây dựng bằng **React Native (Expo)** kết hợp **SQLite (`expo-sqlite`)**, đáp ứng đầy đủ yêu cầu của Bài tập 3 — Bài 4. Ứng dụng tách biệt hoàn toàn tầng xử lý cơ sở dữ liệu (`db/database.js`) khỏi giao diện (`App.js` và các `components/`), sử dụng truy vấn SQL có tham số (`?`), ràng buộc khóa ngoại (`FOREIGN KEY`), kiểm tra dữ liệu đầu vào (không cho phép trùng mã sinh viên, kiểm tra email/SĐT/điểm 0–10), đồng thời có cơ chế fallback an toàn khi xem trước trên môi trường thiếu native SQLite.

---

## 2. Thông tin sinh viên & repo nộp bài

| Hạng mục | Thông tin |
| --- | --- |
| Sinh viên | A Nguyên |
| Lớp | CD_CNTT18B |
| Ngành | Công nghệ thông tin |
| Trường | Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang |
| Tên bài nộp | `StudentApp` |
| Đường dẫn GitHub | `React-Native/Bai04/Bt03/Readme.md` |
| Link Expo | `<DÁN_LINK_EXPO_SNACK_HOẶC_EXPO_GO>` |

---

## 3. Cấu trúc thư mục dự án

```text
React-Native/
 └── Bai04/
      └── Bt03/
           ├── Readme.md
           └── StudentApp/
                ├── App.js
                ├── package.json
                ├── assets/
                │    └── screenshots/
                │         ├── 01_home_seeded_20_students.png
                │         ├── 02_class_stats_and_filter.png
                │         ├── 03_search_and_sort.png
                │         ├── 04_modal_add_edit_class.png
                │         ├── 05_modal_add_edit_student.png
                │         ├── 06_duplicate_code_validation.png
                │         └── 07_delete_class_restrict.png
                ├── db/
                │    └── database.js
                └── components/
                     ├── ClassModal.js
                     ├── ClassStats.js
                     ├── StudentItem.js
                     └── StudentModal.js
