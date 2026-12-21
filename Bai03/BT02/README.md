# Bài tập 2: Ứng dụng sao chép văn bản (ClipboardApp)

- **Sinh viên:** A Nguyên — Lớp `CD_CNTT18B`
- **Ngành / Trường:** Công nghệ thông tin — Trường Cao đẳng Kỹ thuật Công nghệ Nha Trang
- **Học phần:** Bài 3 — Sử dụng các API (React Native)
- **Link ứng dụng Expo (Snack / Expo Go):https://snack.expo.dev/@nguyen2006/clipboardapp
- **Cấu trúc nộp bài:** `React-Native / Bai03 / Bt02 / Readme.md`

---

## 1. Yêu cầu chức năng
- Tạo ô nhập nội dung văn bản (`TextInput` đa dòng).
- Thiết kế 3 nút: **Sao chép**, **Dán**, **Xóa**.
- Hiển thị nội dung được dán từ Clipboard.
- Tự động ẩn bàn phím sau khi sao chép (`Keyboard.dismiss()`).
- Hiển thị số ký tự của nội dung đang nhập (`inputText.length`).
- Kiểm tra và cảnh báo khi người dùng chưa nhập nội dung.

---

## 2. Các dòng code chính trong `App.js`
```jsx
const handleCopy = async () => {
  Keyboard.dismiss();

  if (!inputText.trim()) {
    setFeedback('Vui lòng nhập nội dung trước khi sao chép!');
    setFeedbackType('warning');
    return;
  }

  await Clipboard.setStringAsync(inputText);
  setFeedback(`Đã sao chép \${inputText.length} ký tự vào Clipboard.`);
  setFeedbackType('success');
};

const handlePaste = async () => {
  const clipboardContent = await Clipboard.getStringAsync();
  if (!clipboardContent) {
    setCopiedText('');
    setFeedback('Clipboard hiện đang trống, không có nội dung để dán.');
    setFeedbackType('warning');
    return;
  }
  setCopiedText(clipboardContent);
  setInputText(clipboardContent);
  setFeedback(`Đã dán \${clipboardContent.length} ký tự từ Clipboard.`);
  setFeedbackType('success');
};

const handleClear = () => {
  Keyboard.dismiss();
  setInputText('');
  setCopiedText('');
  setFeedback('Đã xóa nội dung nhập và kết quả dán.');
  setFeedbackType('danger');
};
```

---

## 3. Hình ảnh sự thay đổi giao diện & component

| Trạng thái | Component thay đổi | Ảnh minh họa |
| :--- | :--- | :--- |
| Giao diện ban đầu | `TextInput` rỗng, bộ đếm `0` ký tự | ![Initial](./assets/01-initial.png) |
| Cảnh báo chưa nhập | Nhấn **Sao chép** khi rỗng -> `feedbackBox` (`warning`) | ![Empty Warning](./assets/02-empty-warning.png) |
| Đang nhập & đếm ký tự | `TextInput` có nội dung, cập nhật `inputText.length` | ![Typing](./assets/03-typing.png) |
| Sau khi **Sao chép** | Ẩn bàn phím + `Clipboard.setStringAsync` + `success` | ![Copied](./assets/04-copied.png) |
| Sau khi **Dán** | `Clipboard.getStringAsync` + hiển thị `pastedBox` | ![Pasted](./assets/05-pasted.png) |
| Sau khi **Xóa** | Reset `inputText`, `copiedText`, bộ đếm về `0` | ![Cleared](./assets/06-cleared.png) |
