# Bài tập 9: Ứng dụng Flashcard học từ vựng (`FlashCardApp`)

- **Sinh viên:** A Nguyên
- **Lớp:** `CD_CNTT18B`
- **Ngành:** Công nghệ Thông tin — Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
- **Môn / Bài:** Bài 2 - Xây dựng giao diện ứng dụng với React Native
- **Tên ứng dụng Expo:** `FlashCardApp`
- **Link ứng dụng Expo (`FlashCardApp`):** `https://snack.expo.dev/@nguyen2006/-flashcardapp`
- **Đường dẫn GitHub:** `React-Native/Bai02/Bt09`

---

## 1. Mục tiêu bài thực hành
- Vận dụng `Animated` API (`Animated.Value`, `Animated.spring`, `Animated.timing`, `Animated.parallel`, `interpolate`) trong React Native để xây dựng trải nghiệm học từ vựng sinh động, phản hồi nhanh.
- Thiết kế giao diện dạng component hóa, tách bạch phần hiển thị và trạng thái điều khiển: `DeckCard`, `Flashcard`, `ProgressBar`, `StudyControls`, `ResultSummary`.
- Quản lý đầy đủ vòng đời một phiên học từ vựng: chọn bộ từ -> lật thẻ xem nghĩa -> đánh dấu **Đã nhớ** / **Cần ôn tập** -> điều hướng **Tiếp theo** / **Quay lại** -> theo dõi tiến độ (`x/N thẻ`) -> xem tổng kết khi hoàn thành.

---

## 2. Cấu trúc thư mục dự án

```text
Bt09/
├── App.js
├── data/
│   └── decks.js
├── components/
│   ├── DeckCard.js
│   ├── Flashcard.js
│   ├── ProgressBar.js
│   ├── StudyControls.js
│   └── ResultSummary.js
├── screenshots/
│   ├── 01-deck-list.png
│   ├── 02-deck-press.png
│   ├── 03-flashcard-front.png
│   ├── 04-flashcard-back.png
│   ├── 05-progress-controls.png
│   └── 06-result-summary.png
└── README.md
