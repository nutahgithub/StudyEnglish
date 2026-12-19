# 📚 StudyEnglish — Destination B1, B2 & C1-C2 Visual Learning Studio

Ứng dụng web tự học trọn bộ 3 giáo trình **Destination (B1 • B2 • C1 & C2)** kết hợp **Ẩn dụ tư duy trực quan**, **272 tranh minh họa 2D theo bối cảnh**, **Mô hình tương tác**, **Giọng đọc Studio Neural AI** và **Hệ thống bài tập chấm điểm tự động**.

---

## ✨ Tính năng nổi bật
- **3 Khóa học đầy đủ:**
  - 📘 **Destination B1:** 42 Units (Ngữ pháp + Từ vựng + Ẩn dụ trực quan + Tranh 2D + Bài tập).
  - 📙 **Destination B2:** 28 Units (Ngữ pháp + Từ vựng + Bài tập + Tranh 2D mở rộng).
  - 🎓 **Destination C1 & C2:** 26 Units nâng cao.
- **Lý thuyết trực quan dễ nhớ:** Bảng ẩn dụ cốt lõi, đối chiếu bẫy phòng thi (`❌ Sai` vs `✅ Đúng`), tranh 2D gắn trực tiếp vào từng mục ngữ pháp kèm câu ví dụ chuẩn sách + dịch nghĩa tiếng Việt.
- **Phát âm Studio Neural AI:** Gói sẵn hơn **430 file MP3** giọng bản xứ Anh - Anh & Anh - Mỹ (`Sonia`, `Ryan`, `Jenny`, `Guy`) chạy tức thì không cần cấu hình server, kèm fallback Web Speech API.
- **Lưu tiến độ tự động:** Tự động lưu tiến độ học và điểm XP ngay trên trình duyệt (`localStorage`).

---

## 🚀 Cách chạy trên máy khác

### 1. Yêu cầu
- **Node.js** (khuyến nghị bản `v18+` hoặc `v20+`).
- *(Tùy chọn)* **Python 3.10+** cài `pip install edge-tts` nếu muốn tự động sinh giọng đọc Neural AI mới cho các câu bất kỳ chưa có trong cache tĩnh.

### 2. Cài đặt & Khởi động
```bash
git clone https://github.com/nutahgithub/StudyEnglish.git
cd StudyEnglish/frontend
npm install
npm run dev
```

Mở trình duyệt tại: **http://localhost:5173/**

*(Nếu muốn mở học trên điện thoại cùng mạng Wi-Fi, chạy: `npm run dev -- --host`)*
