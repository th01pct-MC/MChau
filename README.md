# Thư viện Học liệu Tin học THPT
> Hệ thống Quản lý, Số hóa và Chia sẻ Học liệu điện tử bám sát Chương trình GDPT 2018.

Chào mừng bạn đến với **Thư viện học liệu Tin học** - Nền tảng EdTech toàn diện được thiết kế riêng dành cho giáo viên và học sinh phổ thông trung học để số hóa, phân loại khoa học và thúc đẩy hiệu số chia sẻ tài liệu học cụ trong nhà trường.

---

## 🎨 Tổng quan Kiến trúc Mỹ thuật & UI/UX
Ứng dụng được thiết kế theo trường phái **Clean Modern UI & High-fidelity Interactive Experience**:
- **Tông màu chủ đạo**: Slate - Cobalt - Emerald hiện đại, tinh tế, sạch sẽ và phù hợp nhất với môi trường học đường số hóa.
- **Tính năng độc quyền**:
  - **Syllabus Finder Sidebar**: Menu lọc bài giảng nén chặt theo 3 khối bài giảng (10, 11, 12).
  - **Dynamic QR Code**: Render tự động mã phản hồi nhanh trên thiết bị chiếu lớp để học sinh tự quy quét bằng điện thoại cực kỳ tiện lợi.
  - **Flat-file JSON Sync**: Đồng bộ cơ sở dữ liệu thời gian thực không phụ thuộc vào kết nối mạng ngoài.

---

## 🛠️ Công nghệ phân bổ chính (Technology Stack)
- **Frontend**: React 19, TypeScript, Tailwind CSS, Lucide React icons, Motion, Recharts.
- **Backend**: Node.js Express, Multer (Đảm bảo upload file thật dung lượng lên tới 50MB, ngăn chặn tệp tin thực thi độc hại).
- **Cơ sở dữ liệu**: Flat-file JSON Database (`database.json`, `activity_logs.json`, `collections.json`) giúp mã nguồn hoàn toàn tự lập, dễ dàng chạy thử cục bộ (Localhost) và chịu tải cực tốt mà không cần cài đặt SQL phức tạp.
- **Biên dịch & Đóng gói**: Vite + esbuild (Đóng gói máy chủ backend thành một tệp đơn tự chữa `dist/server.cjs` đảm bảo tương thích 100% trong thùng container và môi trường Vercel).

---

## 📁 Cấu trúc Thư mục Dự án

```text
/
├── server.ts              # Máy chủ Express tích hợp Vite middleware
├── database.json          # Cơ sở dữ liệu học liệu (được seed sẵn 7 tài liệu mẫu)
├── activity_logs.json     # Bộ kiểm định nhật ký hoạt động giáo vụ
├── collections.json       # Phân nhóm bộ sưu tập dạy học
├── uploads/               # Khung thư mục lưu trữ file thật tải lên
├── docs/                  # Tài liệu hướng dẫn sử dụng và cài đặt
│   ├── HUONG_DAN_CAI_DAT.md
│   └── HUONG_DAN_SU_DUNG_GIAO_VIEN.md
├── src/
│   ├── main.tsx           # Entry point
│   ├── App.tsx            # Bảng điều hành Route chính
│   ├── types.ts           # Bản kê TypeScript Interface
│   ├── curriculum.ts      # Khung dữ liệu Phân phối giáo trình Tin học 10, 11, 12
│   └── components/        # Thư mục chứa các View Module biệt lập
│       ├── LoginView.tsx
│       ├── Navbar.tsx
│       ├── Sidebar.tsx
│       ├── DashboardView.tsx
│       ├── ClassroomView.tsx
│       ├── ResourceCard.tsx
│       ├── ResourceDetailModal.tsx
│       ├── UploadView.tsx
│       ├── CollectionsView.tsx
│       ├── StatisticsView.tsx
│       ├── ActivityLogsView.tsx
│       ├── GuideView.tsx
│       └── ProfileView.tsx
├── package.json           # Danh mục thư viện phụ thuộc & Script đóng gói
└── metadata.json          # Metadata mô tả ứng dụng
```

---

## 🚀 Khởi chạy Phát triển Cục bộ (Local)
1. Cài đặt các gói:
   ```bash
   npm install
   ```
2. Khởi chạy chế độ phát triển:
   ```bash
   npm run dev
   ```
3. Truy cập địa chỉ máy chủ: `http://localhost:3000`

---

## 🔒 Quy trình Phân quyền Tài khoản
Hệ thống hỗ trợ 3 nhóm phân quyền:
1. **Ban giám hiệu / Admin (`chau.ha@thpt.edu.vn`)**: Toàn quyền xóa, sửa đổi biên mục học liệu, kiểm dịch hoạt động.
2. **Giáo viên bộ môn (`dung.nt@thpt.edu.vn`)**: Đăng tải học liệu không giới hạn, chỉnh sửa tài liệu chính chủ, tạo lập bộ sưu tập sư phạm riêng.
3. **Học sinh (`student@thpt.edu.vn`)**: Truy cập duyệt tìm học liệu được phép, quét mã QR học cụ hoặc tải trực tiếp tài nguyên bài thực hành.
