/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HelpCircle, BookOpen, Download, UploadCloud, Search, FolderHeart, ShieldCheck, QrCode } from 'lucide-react';

export default function GuideView() {
  return (
    <div id="guide-companion" className="max-w-4xl mx-auto space-y-6 select-none animate-fade-in">
      {/* Header banner */}
      <div className="bg-gradient-to-r from-blue-750 via-teal-700 to-indigo-800 p-6 md:p-8 rounded-3xl text-white shadow-md relative overflow-hidden border border-blue-900">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full filter blur-2xl translate-x-1/3 -translate-y-1/3"></div>
        <div className="relative z-10 space-y-2">
          <div className="bg-white/20 text-white font-extrabold text-[10px] uppercase font-sans tracking-widest px-2.5 py-1 rounded-full inline-flex mb-1">
            CỔNG CẨM NANG NGHIỆP VỤ
          </div>
          <h2 className="text-xl md:text-2xl font-black">HƯỚNG DẪN SỬ DỤNG - THƯ VIỆN HỌC LIỆU TIN HỌC</h2>
          <p className="text-slate-205 text-xs md:text-sm max-w-2xl leading-relaxed font-semibold">
            Chào mừng Thầy Cô và Học sinh đến với hệ thống thư viện bài soạn, giáo án Tin học THPT chuyên nghiệp. Đọc cẩm nang nhanh dưới đây để làm chủ hệ thống.
          </p>
        </div>
      </div>

      {/* Grid of details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Box 1: For teachers */}
        <div className="bg-white p-5 border border-slate-150 rounded-2xl shadow-sm space-y-3.5">
          <div className="flex items-center space-x-2 pb-2.5 border-b border-slate-100">
            <UploadCloud className="h-5 w-5 text-blue-600" />
            <h3 className="font-extrabold text-sm text-slate-800">Dành cho Giáo viên (Thầy/Cô)</h3>
          </div>
          <ul className="space-y-3 text-xs text-slate-650 font-semibold leading-relaxed list-disc pl-4">
            <li>
              <span className="text-slate-900 font-extrabold">Đăng tải học liệu (PPT, PDF, ZIP): </span> 
              Bấm mục "Đăng tải tài liệu" ở menu trái, kéo thả file giáo án lên hệ thống. Chọn lớp, chủ đề học kỳ tương ứng để lưu trữ khoa học.
            </li>
            <li>
              <span className="text-slate-900 font-extrabold">Cấp quyền thông minh: </span> 
              Có thể thiết lập quyền hiển thị cho học sinh (chỉ cho xem, cho tải về, hoặc ẩn làm tài liệu cá nhân).
            </li>
            <li>
              <span className="text-slate-900 font-extrabold">Xuất dữ liệu: </span> 
              Thầy cô có thể truy cập trang thống kê để xuất file Excel danh mục học liệu để viết báo cáo kiểm định và gửi lên Ban giám hiệu.
            </li>
            <li>
              <span className="text-slate-900 font-extrabold">QR Code chia sẻ: </span> 
              Bấm chi tiết học liệu, bật Mã QR Code để học sinh ở dưới bàn học quét trực tiếp bằng camera điện thoại nhanh chóng.
            </li>
          </ul>
        </div>

        {/* Box 2: For students */}
        <div className="bg-white p-5 border border-slate-150 rounded-2xl shadow-sm space-y-3.5">
          <div className="flex items-center space-x-2 pb-2.5 border-b border-slate-100">
            <Download className="h-5 w-5 text-teal-600" />
            <h3 className="font-extrabold text-sm text-slate-800">Dành cho Học sinh (Học cụ số)</h3>
          </div>
          <ul className="space-y-3 text-xs text-slate-650 font-semibold leading-relaxed list-disc pl-4">
            <li>
              <span className="text-slate-900 font-extrabold">Tra cứu bài học: </span> 
              Ở menu bên trái, chọn Khối lớp 10, 11 hoặc 12, click trực tiếp vào Chủ đề để hiển thị nhanh danh sách các bài học tương ứng.
            </li>
            <li>
              <span className="text-slate-950 font-extrabold">Tải file thực hành: </span> 
              Tải slide bài giảng tóm tắt, bộ source code Python hoặc mã nguồn HTML/CSS mẫu để thực hành trực tiếp trên máy tính tại phòng máy.
            </li>
            <li>
              <span className="text-slate-950 font-extrabold">Học tập đa nền tảng: </span> 
              Xem trực tiếp hình ảnh sơ đồ mạng, phóng lớn infographic hoặc mindmap ôn thi ngay trên điện thoại di động dễ dàng.
            </li>
          </ul>
        </div>

      </div>

      {/* Steps Box */}
      <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-sm space-y-4">
        <div className="flex items-center space-x-2 pb-2 border-b border-slate-100">
          <BookOpen className="h-5 w-5 text-indigo-600" />
          <h3 className="font-extrabold text-slate-800 text-sm">3 BƯỚC ĐỂ SỐ HÓA BÀI GIẢNG HIỆU QUẢ</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs leading-relaxed font-semibold">
          <div className="space-y-1.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
            <span className="text-blue-600 font-black text-xs font-mono">BƯỚC 1</span>
            <h4 className="text-slate-900 font-extrabold">Lựa chọn Phân lớp bài học</h4>
            <p className="text-slate-500">
              Chọn Khối lớp 10, 11, 12, chọn Chủ đề tương ứng trong sách giáo khoa Tin học bộ Kết nối tri thức hoặc Chân trời sáng tạo.
            </p>
          </div>

          <div className="space-y-1.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
            <span className="text-emerald-600 font-black text-xs font-mono">BƯỚC 2</span>
            <h4 className="text-slate-900 font-extrabold">Kéo thả tệp học liệu</h4>
            <p className="text-slate-500">
              Chuẩn bị slide PowerPoint, phiếu bài tập Word, ảnh chụp sơ đồ và thả vào vùng tải tệp. Điền tiêu đề, tóm tắt và mô tả.
            </p>
          </div>

          <div className="space-y-1.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
            <span className="text-indigo-600 font-black text-xs font-mono">BƯỚC 3</span>
            <h4 className="text-slate-900 font-extrabold">Tạo Mã QR chia sẻ</h4>
            <p className="text-slate-500">
              Bấm lưu dữ liệu. Bật chế độ trình chiếu chi tiết để lấy mã QR hoặc copy đường link và gửi nhanh vào group zalo của lớp.
            </p>
          </div>
        </div>
      </div>

      {/* Security standard */}
      <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-200/60 flex items-center space-x-3 text-slate-700">
        <ShieldCheck className="h-6 w-6 text-blue-600 shrink-0" />
        <p className="text-xs font-bold text-blue-850 leading-relaxed font-sans">
          Thư viện được xác thực tuân thủ tuyệt đối quy định an toàn bảo mật dữ liệu học bạ giáo vụ của Bộ Giáo dục & Đào tạo. 
          Toàn bộ tài nguyên học sinh tải về được quét sạch virus và kiểm duyệt chính quy.
        </p>
      </div>

    </div>
  );
}
