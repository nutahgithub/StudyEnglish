# Trạng thái dự án: English Learning App (Destination Series Master)

**Thời gian cập nhật:** 04/11/2026 (Phiên bản Hoàn Chỉnh Hệ Thống 3 Khóa Học: B1, B2, C1-C2)

## 1. Tổng quan Hệ thống 3 Khóa học (Tri-Course Architecture)
Ứng dụng học tiếng Anh hiện đã tích hợp toàn bộ **3 giáo trình Destination chuẩn Cambridge / Macmillan**:

1. **Khóa 1: Destination B1 (Intermediate)**
   - **42 bài học** (28 Ngữ pháp + 14 Từ vựng).
   - 42 ảnh chụp trang biểu đồ lý thuyết gốc độ phân giải cao tại `frontend/public/unit_assets/`.
   - Mô hình trực quan tương tác 42 Units (`unitConceptData.ts`).
2. **Khóa 2: Destination B2 (Upper-Intermediate)**
   - **28 bài học** (14 Ngữ pháp + 14 Từ vựng xen kẽ).
   - 28 ảnh chụp trang biểu đồ lý thuyết gốc chuẩn 140 DPI tại `frontend/public/unit_assets_b2/`.
   - Mô hình trực quan tương tác 28 Units (`unitConceptDataB2.ts`).
3. **Khóa 3: Destination C1 & C2 (Advanced & Proficiency)**
   - **26 bài học** (13 Ngữ pháp + 13 Từ vựng chuyên sâu).
   - 26 ảnh chụp trang biểu đồ lý thuyết gốc chuẩn 140 DPI tại `frontend/public/unit_assets_c1c2/`.
   - Mô hình trực quan tương tác 26 Units (`unitConceptDataC1C2.ts`).

---

## 2. Các tính năng Nổi bật
- **Course Switcher tức thì:** Cho phép chuyển đổi linh hoạt giữa cả 3 khóa học ngay tại thanh điều hướng trên cùng (Navbar) và đầu thanh bên (Sidebar).
- **Lưu trữ tiến trình độc lập:** Tiến độ bài tập được ghi nhớ độc lập trong `localStorage` (`dest_b1_completed_units`, `dest_b2_completed_units`, `dest_c1c2_completed_units`), trong khi điểm kinh nghiệm (XP) được tích lũy tổng thể.
- **Trực quan hóa Khái niệm Tương tác:** Trục thời gian (Timeline), Thẻ đổi nghĩa trạng thái (Stative vs Dynamic), Cân bằng đối lập (Contrast Scale), Thang đo trợ động từ (Modals Ladder), Nhánh điều kiện (Conditionals Tree), Thể sai khiến (Causative Flow).
- **Phát âm Tiếng Anh chuẩn 100%:** Tách bạch câu phát âm tiếng Anh chuẩn xác với phần giải thích tiếng Việt, đảm bảo phát âm tự nhiên và rõ ràng.
- **Hỗ trợ Gia sư AI & Cài đặt Giọng đọc Studio:** Tích hợp Gemini AI trợ giảng và giọng đọc Studio chuẩn Anh - Anh / Anh - Mỹ.
- **Serverless / Zero-Backend:** Chạy 100% Client-Side SPA, tải trang siêu tốc.

---

## 3. Trạng thái Vận hành
- **Biên dịch Production (`tsc -b && vite build`):** 100% thành công, 0 lỗi TypeScript / CSS.
- **Vite Dev Server:** Đang chạy ổn định tại `http://localhost:5173/`.
- **Thư mục mã nguồn:** Toàn bộ script phụ trợ được gom gọn gàng trong `scripts/`.
- **Hệ thống Âm thanh Studio Neural AI:** Đã pre-render và map sẵn 436 file MP3 chất lượng cao (`audio_manifest.json`) cho cả 4 giọng phòng thu (Sonia, Ryan, Jenny, Guy) $\rightarrow$ sẵn sàng deploy tĩnh 100% không cần backend.

---

## 4. Hướng dẫn Deploy Miễn Phí (Zero Cost Deployment)
- **Netlify Drop (Nhanh nhất - 1 phút kéo thả):** Kéo thả thư mục `frontend/dist` vào [app.netlify.com/drop](https://app.netlify.com/drop).
- **Vercel CLI / GitHub:** `cd frontend && npx vercel` để nhận link HTTPS miễn phí vĩnh viễn.
- **Mạng nội bộ Wi-Fi (Học trên điện thoại ngay lập tức):** `cd frontend && npm run dev -- --host`, mở địa chỉ `http://<IP-may-tinh>:5173/` trên điện thoại.
