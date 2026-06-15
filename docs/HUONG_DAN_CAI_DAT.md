# HƯỚNG DẪN CÀI ĐẶT& TRIỂN KHAI CHƯƠNG TRÌNH
## THƯ VIỆN HỌC LIỆU TIN HỌC THPT

Tài liệu này hướng dẫn chi tiết cách khởi động, kiểm thử và phân phối sản phẩm phần mềm “Thư viện học liệu Tin học” trên môi trường máy tính cục bộ (Local Máy trạm) hoặc phân phối đám mây (Vercel/Dịch vụ cloud).

---

### I. CÁC TIỀN ĐỀ CẦN CHUẨN BỊ (PREREQUISITES)
Trước khi cài đặt, hãy đảm bảo máy tính của bạn đã được cài đặt sẵn các gói sau:
1. **Node.js (Phiên bản v18 trở lên)**: [Tải về tại đây](https://nodejs.org/)
2. **Trình duyệt Web hiện đại**: Google Chrome, Microsoft Edge, Safari...
3. **Cổng nạp phần mềm**: Git (Nếu tải từ source repository).

---

### II. CÁC BƯỚC CÀI ĐẶT CHI TIẾT (LOCAL DEPLOYMENT)

#### Bước 1: Giải nén mã nguồn hoặc clone dự án
Nếu nhận mã nguồn dưới dạng tệp nén `.zip`, hãy click chuột phải chọn **Extract All** (Giải nén) vào một thư mục cụ thể trên thiết bị ổ đĩa.

Nếu sử dụng lệnh Git Clone:
```bash
git clone <repository_url> thu-vien-hoc-lieu-tin-hoc
cd thu-vien-hoc-lieu-tin-hoc
```

#### Bước 2: Cài đặt các gói thư viện phụ thuộc (Dependencies)
Bật ứng dụng terminal (Command Prompt trên Windows hoặc Terminal trên MacOS), di chuyển vào đúng thư mục phần mềm và kích hoạt lệnh cài đặt:
```bash
npm install
```
Hệ thống sẽ tải toàn bộ các tệp thư viện chính diện bao gồm: Express server, React 19, tailwind CSS, Recharts, multer, lucide-react, motion...

#### Bước 3: Thiết lập các biến môi trường
Mã nguồn đã đi kèm tệp cấu hình `.env.example`. Hãy tạo một tệp mới tên `.env` tại thư mục gốc và sao chép cấu trúc tương ứng:
```env
GEMINI_API_KEY="MY_GEMINI_API_KEY"
APP_URL="http://localhost:3000"
```

#### Bước 4: Khởi chạy chế độ kiểm thử phát triển (Development Mode)
Chạy lệnh khởi chạy máy chủ dưới đây:
```bash
npm run dev
```
Nhật ký máy chủ sẽ thông báo:
`Express custom server running on http://localhost:3000`

Mở trình duyệt và truy cập vào địa chỉ: `http://localhost:3000` để bắt đầu khai thác!

---

### III. BƯỚC ĐÓNG GÓI VÀ CHẠY THẬT SẢN PHẨM (PRODUCTION BUILD)
Để đóng gói và tăng hiệu năng vận chuyển cho nhà trường sử dụng lâu dài:
1. **Đóng gói mã nguồn**:
   ```bash
   npm run build
   ```
2. **Khởi chạy máy chủ phân phối thật**:
   ```bash
   npm run start
   ```
Máy chủ Express sẽ tự động phục vụ file tĩnh kết xuất từ `dist/` cùng cổng ngự trị 3000, tối ưu hóa tốc độ tải và bọc an toàn tuyệt đối.
