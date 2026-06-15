/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Grade, Topic, Lesson, Resource, ResourceTypeKey, VisibilityType } from './types';

export const GRADES: Grade[] = [
  { id: '10', name: 'Tin học lớp 10', description: 'Chương trình Tin học định hướng hướng nghiệp và khoa học máy tính lớp 10.' },
  { id: '11', name: 'Tin học lớp 11', description: 'Chương trình Tin học tập trung Cơ sở dữ liệu và Phần mềm chỉnh sửa ảnh/lọc video.' },
  { id: '12', name: 'Tin học lớp 12', description: 'Chương trình Tin học về Trí tuệ nhân tạo (AI), Mạng máy tính và Thiết kế trang web.' }
];

export const TOPICS: Topic[] = [
  // LỚP 10
  { id: 't10-1', gradeId: '10', name: 'Chủ đề 1: Máy tính và xã hội tri thức', orderNumber: 1 },
  { id: 't10-2', gradeId: '10', name: 'Chủ đề 2: Mạng máy tính và Internet', orderNumber: 2 },
  { id: 't10-3', gradeId: '10', name: 'Chủ đề 3: Đạo đức, pháp luật và văn hoá trong môi trường số', orderNumber: 3 },
  { id: 't10-4', gradeId: '10', name: 'Chủ đề 4: Ứng dụng Tin học', orderNumber: 4 },
  { id: 't10-5', gradeId: '10', name: 'Chủ đề 5: Giải quyết vấn đề với sự trợ giúp của máy tính', orderNumber: 5 },
  { id: 't10-6', gradeId: '10', name: 'Chủ đề 6: Hướng nghiệp với Tin học', orderNumber: 6 },

  // LỚP 11
  { id: 't11-1', gradeId: '11', name: 'Chủ đề 1: Máy tính và xã hội tri thức', orderNumber: 1 },
  { id: 't11-2', gradeId: '11', name: 'Chủ đề 2: Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', orderNumber: 2 },
  { id: 't11-3', gradeId: '11', name: 'Chủ đề 3: Đạo đức, pháp luật và văn hoá trong môi trường số', orderNumber: 3 },
  { id: 't11-4', gradeId: '11', name: 'Chủ đề 4: Giới thiệu các hệ cơ sở dữ liệu', orderNumber: 4 },
  { id: 't11-5', gradeId: '11', name: 'Chủ đề 5: Hướng nghiệp với Tin học', orderNumber: 5 },
  { id: 't11-6', gradeId: '11', name: 'Chủ đề 6: Thực hành tạo và khai thác cơ sở dữ liệu', orderNumber: 6 },
  { id: 't11-7', gradeId: '11', name: 'Chủ đề 7: Phần mềm chỉnh sửa ảnh và làm video', orderNumber: 7 },

  // LỚP 12
  { id: 't12-1', gradeId: '12', name: 'Chủ đề 1: Máy tính và xã hội tri thức', orderNumber: 1 },
  { id: 't12-2', gradeId: '12', name: 'Chủ đề 2: Mạng máy tính và Internet', orderNumber: 2 },
  { id: 't12-3', gradeId: '12', name: 'Chủ đề 3: Đạo đức, pháp luật và văn hoá trong môi trường số', orderNumber: 3 },
  { id: 't12-4', gradeId: '12', name: 'Chủ đề 4: Giải quyết vấn đề với sự trợ giúp của máy tính', orderNumber: 4 },
  { id: 't12-5', gradeId: '12', name: 'Chủ đề 5: Hướng nghiệp với Tin học', orderNumber: 5 },
  { id: 't12-6', gradeId: '12', name: 'Chủ đề 6: Máy tính và xã hội tri thức', orderNumber: 6 },
  { id: 't12-7', gradeId: '12', name: 'Chủ đề 7: Ứng dụng tin học', orderNumber: 7},
];

export const LESSONS: Lesson[] = [
  // LỚP 10 - T1
  { id: 'l10-1', topicId: 't10-1', gradeId: '10', name: 'Bài 1: Thông tin và xử lí thông tin', orderNumber: 1 },
  { id: 'l10-2', topicId: 't10-1', gradeId: '10', name: 'Bài 2: Vai trò của thiết bị thông minh', orderNumber: 2 },
  { id: 'l10-7', topicId: 't10-1', gradeId: '10', name: 'Bài 7: Thực hành sử dụng thiết bị số thông dụng', orderNumber: 3 },
  // LỚP 10 - T2
  { id: 'l10-8', topicId: 't10-2', gradeId: '10', name: 'Bài 8: Mạng máy tính trong cuộc sống hiện đại', orderNumber: 1 },
  { id: 'l10-9', topicId: 't10-2', gradeId: '10', name: 'Bài 9: An toàn trên không gian mạng', orderNumber: 2 },
  { id: 'l10-10', topicId: 't10-2', gradeId: '10', name: 'Bài 10: Thực hành khai thác tài nguyên trên Internet', orderNumber: 3 },
  // LỚP 10 - T3
  { id: 'l10-11', topicId: 't10-3', gradeId: '10', name: 'Bài 11: Ứng xử trên môi trường số. Nghĩa vụ tôn trọng bản quyền', orderNumber: 1 },
  // LỚP 10 - T4
  { id: 'l10-12', topicId: 't10-4', gradeId: '10', name: 'Bài 12: Phần mềm thiết kế đồ họa', orderNumber: 1 },
  { id: 'l10-13', topicId: 't10-4', gradeId: '10', name: 'Bài 13: Bổ sung các đối tượng đồ họa', orderNumber: 2 },
  { id: 'l10-14', topicId: 't10-4', gradeId: '10', name: 'Bài 14: Làm việc với đối tượng đường và văn bản', orderNumber: 3 },
  { id: 'l10-15', topicId: 't10-4', gradeId: '10', name: 'Bài 15: Hoàn thiện hình ảnh đồ họa', orderNumber: 4 },
  // LỚP 10 - T5
  { id: 'l10-16', topicId: 't10-5', gradeId: '10', name: 'Bài 16: Ngôn ngữ lập trình bậc cao Python', orderNumber: 1 },
  { id: 'l10-17', topicId: 't10-5', gradeId: '10', name: 'Bài 17: Biến và lệnh gán', orderNumber: 2 },
  { id: 'l10-18', topicId: 't10-5', gradeId: '10', name: 'Bài 18: Các lệnh vào ra đơn giản', orderNumber: 3 },
  { id: 'l10-19', topicId: 't10-5', gradeId: '10', name: 'Bài 19: Câu lệnh rẽ nhánh if', orderNumber: 4 },
  { id: 'l10-20', topicId: 't10-5', gradeId: '10', name: 'Bài 20: Câu lệnh lặp for', orderNumber: 5 },
  { id: 'l10-21', topicId: 't10-5', gradeId: '10', name: 'Bài 21: Câu lệnh lặp while', orderNumber: 6 },
  { id: 'l10-22', topicId: 't10-5', gradeId: '10', name: 'Bài 22: Kiểu dữ liệu danh sách', orderNumber: 7 },
  { id: 'l10-23', topicId: 't10-5', gradeId: '10', name: 'Bài 23: Một số lệnh làm việc với dữ liệu danh sách', orderNumber: 8 },
  { id: 'l10-24', topicId: 't10-5', gradeId: '10', name: 'Bài 24: Xâu kí tự', orderNumber: 9 },
  { id: 'l10-25', topicId: 't10-5', gradeId: '10', name: 'Bài 25: Một số lệnh làm việc với xâu kí tự', orderNumber: 10 },
  { id: 'l10-26', topicId: 't10-5', gradeId: '10', name: 'Bài 26: Hàm trong Python', orderNumber: 11 },
  { id: 'l10-27', topicId: 't10-5', gradeId: '10', name: 'Bài 27: Tham số của hàm', orderNumber: 12 },
  { id: 'l10-28', topicId: 't10-5', gradeId: '10', name: 'Bài 28: Phạm vi của biến', orderNumber: 13 },
  { id: 'l10-29', topicId: 't10-5', gradeId: '10', name: 'Bài 29: Nhận biết lỗi chương trình', orderNumber: 14 },
  { id: 'l10-30', topicId: 't10-5', gradeId: '10', name: 'Bài 30: Kiểm thử và gỡ lỗi chương trình', orderNumber: 15 },
  { id: 'l10-31', topicId: 't10-5', gradeId: '10', name: 'Bài 31: Thực hành viết chương trình đơn giản', orderNumber: 16 },
  { id: 'l10-32', topicId: 't10-5', gradeId: '10', name: 'Bài 32: Ôn tập lập trình Python', orderNumber: 17 },
  // LỚP 10 - T6
  { id: 'l10-33', topicId: 't10-6', gradeId: '10', name: 'Bài 33: Nghề thiết kế đồ họa máy tính', orderNumber: 1 },
  { id: 'l10-34', topicId: 't10-6', gradeId: '10', name: 'Bài 34: Nghề phát triển phần mềm', orderNumber: 2 },

  // LỚP 11 - T1
  { id: 'l11-1', topicId: 't11-1', gradeId: '11', name: 'Bài 1: Hệ điều hành', orderNumber: 1 },
  { id: 'l11-2', topicId: 't11-1', gradeId: '11', name: 'Bài 2: Thực hành sử dụng hệ điều hành', orderNumber: 2 },
  { id: 'l11-3', topicId: 't11-1', gradeId: '11', name: 'Bài 3: Phần mềm nguồn mở và phần mềm chạy trên Internet', orderNumber: 3 },
  { id: 'l11-4', topicId: 't11-1', gradeId: '11', name: 'Bài 4: Bên trong máy tính', orderNumber: 4 },
  { id: 'l11-5', topicId: 't11-1', gradeId: '11', name: 'Bài 5: Kết nối máy tính với các thiết bị số', orderNumber: 5 },
  // LỚP 11 - T2
  { id: 'l11-6', topicId: 't11-2', gradeId: '11', name: 'Bài 6: Lưu trữ và chia sẻ tệp tin trên Internet', orderNumber: 1 },
  { id: 'l11-7', topicId: 't11-2', gradeId: '11', name: 'Bài 7: Thực hành tìm kiếm thông tin trên Internet', orderNumber: 2 },
  { id: 'l11-8', topicId: 't11-2', gradeId: '11', name: 'Bài 8: Thực hành nâng cao sử dụng thư điện tử và mạng xã hội', orderNumber: 3 },
  // LỚP 11 - T3
  { id: 'l11-9', topicId: 't11-3', gradeId: '11', name: 'Bài 9: Giao tiếp an toàn trên Internet', orderNumber: 1 },
  // LỚP 11 - T4
  { id: 'l11-10', topicId: 't11-4', gradeId: '11', name: 'Bài 10: Lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí', orderNumber: 1 },
  { id: 'l11-11', topicId: 't11-4', gradeId: '11', name: 'Bài 11: Cơ sở dữ liệu', orderNumber: 2 },
  { id: 'l11-12', topicId: 't11-4', gradeId: '11', name: 'Bài 12: Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu', orderNumber: 3 },
  { id: 'l11-13', topicId: 't11-4', gradeId: '11', name: 'Bài 13: Cơ sở dữ liệu quan hệ', orderNumber: 4 },
  { id: 'l11-14', topicId: 't11-4', gradeId: '11', name: 'Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc', orderNumber: 5 },
  { id: 'l11-15', topicId: 't11-4', gradeId: '11', name: 'Bài 15: Bảo mật và an toàn hệ cơ sở dữ liệu', orderNumber: 6 },
  // LỚP 11 - T5
  { id: 'l11-16', topicId: 't11-5', gradeId: '11', name: 'Bài 16: Nghề quản trị cơ sở dữ liệu', orderNumber: 1 },
  // LỚP 11 - T6
  { id: 'l11-17', topicId: 't11-6', gradeId: '11', name: 'Bài 17: Quản trị cơ sở dữ liệu trên máy tính', orderNumber: 1 },
  { id: 'l11-18', topicId: 't11-6', gradeId: '11', name: 'Bài 18: Thực hành xác định cấu trúc bảng và các trường khóa', orderNumber: 2 },
  { id: 'l11-19', topicId: 't11-6', gradeId: '11', name: 'Bài 19: Thực hành tạo lập cơ sở dữ liệu và các bảng', orderNumber: 3 },
  { id: 'l11-20', topicId: 't11-6', gradeId: '11', name: 'Bài 20: Thực hành tạo lập các bảng có khóa ngoài', orderNumber: 4 },
  { id: 'l11-21', topicId: 't11-6', gradeId: '11', name: 'Bài 21: Thực hành cập nhật và truy xuất dữ liệu các bảng', orderNumber: 5 },
  { id: 'l11-22', topicId: 't11-6', gradeId: '11', name: 'Bài 22: Thực hành cập nhật bảng dữ liệu có tham chiếu', orderNumber: 6 },
  { id: 'l11-23', topicId: 't11-6', gradeId: '11', name: 'Bài 23: Thực hành truy xuất dữ liệu qua liên kết các bảng', orderNumber: 7 },
  { id: 'l11-24', topicId: 't11-6', gradeId: '11', name: 'Bài 24: Thực hành sao lưu dữ liệu', orderNumber: 8 },
  // LỚP 11 - T7
  { id: 'l11-25', topicId: 't11-7', gradeId: '11', name: 'Bài 25: Phần mềm chỉnh sửa ảnh', orderNumber: 1 },
  { id: 'l11-26', topicId: 't11-7', gradeId: '11', name: 'Bài 26: Công cụ tinh chỉnh màu sắc và công cụ chọn', orderNumber: 2 },
  { id: 'l11-27', topicId: 't11-7', gradeId: '11', name: 'Bài 27: Công cụ vẽ và một số ứng dụng', orderNumber: 3 },
  { id: 'l11-28', topicId: 't11-7', gradeId: '11', name: 'Bài 28: Tạo ảnh động', orderNumber: 4 },
  { id: 'l11-29', topicId: 't11-7', gradeId: '11', name: 'Bài 29: Khám phá phần mềm làm phim', orderNumber: 5 },
  { id: 'l11-30', topicId: 't11-7', gradeId: '11', name: 'Bài 30: Biên tập phim', orderNumber: 6 },
  { id: 'l11-31', topicId: 't11-7', gradeId: '11', name: 'Bài 31: Thực hành tạo phim hoạt hình', orderNumber: 7 },

  // LỚP 12 - T1
  { id: 'l12-1', topicId: 't12-1', gradeId: '12', name: 'Bài 1: Làm quen với Trí tuệ nhân tạo', orderNumber: 1 },
  { id: 'l12-2', topicId: 't12-1', gradeId: '12', name: 'Bài 2: Trí tuệ nhân tạo trong khoa học và đời sống', orderNumber: 2 },
  // LỚP 12 - T2
  { id: 'l12-3', topicId: 't12-2', gradeId: '12', name: 'Bài 3: Một số thiết bị mạng thông dụng', orderNumber: 1 },
  { id: 'l12-4', topicId: 't12-2', gradeId: '12', name: 'Bài 4: Giao thức mạng', orderNumber: 2 },
  { id: 'l12-5', topicId: 't12-2', gradeId: '12', name: 'Bài 5: Thực hành chia sẻ tài nguyên trên mạng', orderNumber: 3 },
  // LỚP 12 - T3
  { id: 'l12-6', topicId: 't12-3', gradeId: '12', name: 'Bài 6: Giao tiếp và ứng xử trong không gian mạng', orderNumber: 1 },
  // LỚP 12 - T4
  { id: 'l12-7', topicId: 't12-4', gradeId: '12', name: 'Bài 7: HTML và cấu trúc trang web', orderNumber: 1 },
  { id: 'l12-8', topicId: 't12-4', gradeId: '12', name: 'Bài 8: Định dạng văn bản', orderNumber: 2 },
  { id: 'l12-9', topicId: 't12-4', gradeId: '12', name: 'Bài 9: Tạo danh sách, bảng', orderNumber: 3 },
  { id: 'l12-10', topicId: 't12-4', gradeId: '12', name: 'Bài 10: Tạo liên kết', orderNumber: 4 },
  { id: 'l12-11', topicId: 't12-4', gradeId: '12', name: 'Bài 11: Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web', orderNumber: 5 },
  { id: 'l12-12', topicId: 't12-4', gradeId: '12', name: 'Bài 12: Tạo biểu mẫu', orderNumber: 6 },
  { id: 'l12-13', topicId: 't12-4', gradeId: '12', name: 'Bài 13: Khái niệm, vai trò của CSS', orderNumber: 7 },
  { id: 'l12-14', topicId: 't12-4', gradeId: '12', name: 'Bài 14: Định dạng văn bản bằng CSS', orderNumber: 8 },
  { id: 'l12-15', topicId: 't12-4', gradeId: '12', name: 'Bài 15: Tạo màu cho chữ và nền', orderNumber: 9 },
  { id: 'l12-16', topicId: 't12-4', gradeId: '12', name: 'Bài 16: Định dạng khung', orderNumber: 10 },
  { id: 'l12-17', topicId: 't12-4', gradeId: '12', name: 'Bài 17: Các mức ưu tiên của bộ chọn', orderNumber: 11 },
  { id: 'l12-18', topicId: 't12-4', gradeId: '12', name: 'Bài 18: Thực hành tổng hợp thiết kế trang web', orderNumber: 12 },
  // LỚP 12 - T5
  { id: 'l12-19', topicId: 't12-5', gradeId: '12', name: 'Bài 19: Dịch vụ sửa chữa và bảo trì máy tính', orderNumber: 1 },
  { id: 'l12-20', topicId: 't12-5', gradeId: '12', name: 'Bài 20: Nhóm nghề quản trị trong ngành Công nghệ thông tin', orderNumber: 2 },
  { id: 'l12-21', topicId: 't12-5', gradeId: '12', name: 'Bài 21: Hội thảo hướng nghiệp', orderNumber: 3 },
  // LỚP 12 - T6
  { id: 'l12-22', topicId: 't12-6', gradeId: '12', name: 'Bài 22: Thực hành kết nối các thiết bị số', orderNumber: 6 },

  { id: 'l12-23', topicId: 't12-7', gradeId: '12', name: 'Bài 23: Chuẩn bị xây dựng trang web', orderNumber: 7 },
  { id: 'l12-24', topicId: 't12-7', gradeId: '12', name: 'Bài 24: Xây dựng phần đầu trang web', orderNumber: 7 },
  { id: 'l12-25', topicId: 't12-7', gradeId: '12', name: 'Bài 25: Xây dựng phần thân và chân trang web', orderNumber: 7 },
  { id: 'l12-26', topicId: 't12-7', gradeId: '12', name: 'Bài 26: Liên kết và thanh điều hướng', orderNumber: 7 },
  { id: 'l12-27', topicId: 't12-7', gradeId: '12', name: 'Bài 27: Biểu mẫu trên trang web', orderNumber: 7 },
  { id: 'l12-28', topicId: 't12-7', gradeId: '12', name: 'Bài 28: Thực hành tổng hợp', orderNumber: 7 }
];

export const INITIAL_RESOURCES: Resource[] = [
  {
    id: "res-1",
    title: "Tin học 10 – Thông tin và xử lí thông tin",
    description: "Bài giảng PowerPoint chi tiết bao gồm định nghĩa thông tin, dữ liệu, vật mang tin và quá trình xử lí thông tin trong máy tính.",
    gradeId: "10",
    topicId: "t10-1",
    lessonId: "l10-1",
    resourceTypeKey: ResourceTypeKey.POWERPOINT,
    fileName: "TinHoc10_Bai1_ThongTinVaXuLiThongTin.pptx",
    fileUrl: "/api/download/TinHoc10_Bai1_ThongTinVaXuLiThongTin.pptx",
    fileType: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    fileSize: 4194304, // 4MB
    thumbnailUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&q=80",
    tags: ["Thuyết trình", "Lý thuyết", "Tin học 10"],
    schoolYear: "2025-2026",
    visibility: VisibilityType.PUBLIC,
    uploadedBy: "GV. Hà Thị Minh Châu",
    uploadedByEmail: "th01pct@gmail.com",
    viewCount: 154,
    downloadCount: 89,
    createdAt: "2026-06-01T08:30:00Z",
    updatedAt: "2026-06-01T08:30:00Z"
  },
  {
    id: "res-2",
    title: "Phiếu học tập – An toàn trên không gian mạng",
    description: "Phiếu ôn thi và thực hành nhóm cho học sinh. Giúp nhận biết các mối đe dọa trực tuyến và cách tự bảo vệ tài khoản số cá nhân.",
    gradeId: "10",
    topicId: "t10-2",
    lessonId: "l10-9",
    resourceTypeKey: ResourceTypeKey.WORKSHEET,
    fileName: "PhieuHocTap_AnToanTrenKhongGianMang.docx",
    fileUrl: "/api/download/PhieuHocTap_AnToanTrenKhongGianMang.docx",
    fileType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    fileSize: 153600, // 150KB
    thumbnailUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&q=80",
    tags: ["Phiếu bài tập", "Bài tập nhóm", "An toàn thông tin"],
    schoolYear: "2025-2026",
    visibility: VisibilityType.STUDENT_DOWN,
    uploadedBy: "GV. Hà Thị Minh Châu",
    uploadedByEmail: "th01pct@gmail.com",
    viewCount: 201,
    downloadCount: 142,
    createdAt: "2026-06-04T14:15:00Z",
    updatedAt: "2026-06-04T14:15:00Z"
  },
  {
    id: "res-3",
    title: "Đề kiểm tra giữa kỳ I – Tin học 10",
    description: "Đề thi mẫu 40 câu trắc nghiệm khách quan có kèm theo đáp án, bám sát ma trận kiểm tra của Bộ Giáo dục cho học kỳ I.",
    gradeId: "10",
    topicId: "t10-1",
    lessonId: "l10-1",
    resourceTypeKey: ResourceTypeKey.TEST,
    fileName: "DeKiemTra_GiuaKyI_TinHoc10_CoDapAn.pdf",
    fileUrl: "/api/download/DeKiemTra_GiuaKyI_TinHoc10_CoDapAn.pdf",
    fileType: "application/pdf",
    fileSize: 819200, // 800KB
    thumbnailUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80",
    tags: ["Đề kiểm tra", "Đáp án", "Trắc nghiệm"],
    schoolYear: "2025-2026",
    visibility: VisibilityType.STUDENT_VIEW,
    uploadedBy: "GV. Hà Thị Minh Châu",
    uploadedByEmail: "th01pct@gmail.com",
    viewCount: 312,
    downloadCount: 220,
    createdAt: "2026-06-08T09:00:00Z",
    updatedAt: "2026-06-10T10:30:00Z"
  },
  {
    id: "res-4",
    title: "Video hướng dẫn nội quy phòng máy",
    description: "Video sinh động hướng dẫn học sinh nội qui phòng hành nghề thực hành máy tính: tư thế ngồi đúng, bật/tắt máy tính và an toàn điện học phòng máy.",
    gradeId: "11",
    topicId: "t11-1",
    lessonId: "l11-5",
    resourceTypeKey: ResourceTypeKey.VIDEO,
    fileName: "Video_NoiQuyPhongMayTinhTHPT.mp4",
    fileUrl: "/api/download/Video_NoiQuyPhongMayTinhTHPT.mp4",
    fileType: "video/mp4",
    fileSize: 26214400, // 25MB
    thumbnailUrl: "https://images.unsplash.com/photo-1548345680-f5475ea5df84?w=400&q=80",
    tags: ["Hướng dẫn", "Nội quy", "Video mầm non"],
    schoolYear: "2025-2026",
    visibility: VisibilityType.PUBLIC,
    uploadedBy: "GV. Nguyễn Tấn Dũng",
    uploadedByEmail: "dung.nt@thpt.edu.vn",
    viewCount: 450,
    downloadCount: 75,
    createdAt: "2026-05-15T15:20:00Z",
    updatedAt: "2026-05-15T15:20:00Z"
  },
  {
    id: "res-5",
    title: "Sơ đồ mạng máy tính",
    description: "Hình vẽ trực quan mô tả các mô hình mạng LAN, WAN, Client-Server, Peer-to-Peer kèm chú thích chi tiết bằng tiếng Việt.",
    gradeId: "12",
    topicId: "t12-2",
    lessonId: "l12-3",
    resourceTypeKey: ResourceTypeKey.IMAGE,
    fileName: "SoDo_MangMayTinh_TruongHoc.png",
    fileUrl: "/api/download/SoDo_MangMayTinh_TruongHoc.png",
    fileType: "image/png",
    fileSize: 1228800, // 1.2MB
    thumbnailUrl: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400&q=80",
    tags: ["Sơ đồ", "Hình minh họa", "Thiết bị mạng"],
    schoolYear: "2025-2026",
    visibility: VisibilityType.PUBLIC,
    uploadedBy: "GV. Hà Thị Minh Châu",
    uploadedByEmail: "th01pct@gmail.com",
    viewCount: 180,
    downloadCount: 110,
    createdAt: "2026-06-12T07:45:00Z",
    updatedAt: "2026-06-12T07:45:00Z"
  },
  {
    id: "res-6",
    title: "File thực hành HTML cơ bản",
    description: "Bộ mã nguồn mẫu (.html, .css) để học sinh thực hành thiết kế cấu trúc một trang web cá nhân trong bài 18.",
    gradeId: "12",
    topicId: "t12-4",
    lessonId: "l12-7",
    resourceTypeKey: ResourceTypeKey.PRACTICE,
    fileName: "ThucHanhWeb_HTML_CoBan.zip",
    fileUrl: "/api/download/ThucHanhWeb_HTML_CoBan.zip",
    fileType: "application/zip",
    fileSize: 45056, // 44KB
    thumbnailUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&q=80",
    tags: ["Thực hành", "HTML", "Mã nguồn mẫu"],
    schoolYear: "2025-2026",
    visibility: VisibilityType.STUDENT_DOWN,
    uploadedBy: "GV. Hà Thị Minh Châu",
    uploadedByEmail: "th01pct@gmail.com",
    viewCount: 289,
    downloadCount: 215,
    createdAt: "2026-06-14T11:00:00Z",
    updatedAt: "2026-06-14T11:00:00Z"
  },
  {
    id: "res-7",
    title: "Mindmap – 12SDTD_BAI15",
    description: "Sơ đồ tư duy tóm tắt toàn bộ khái niệm, thuộc tính và bộ chọn CSS phục vụ ôn thi bài 15 - Tạo màu cho chữ và nền.",
    gradeId: "12",
    topicId: "t12-4",
    lessonId: "l12-15",
    resourceTypeKey: ResourceTypeKey.MINDMAP,
    fileName: "Mindmap_CSS_ColorAndBackground.pdf",
    fileUrl: "/api/download/Mindmap_CSS_ColorAndBackground.pdf",
    fileType: "application/pdf",
    fileSize: 1048576, // 1MB
    thumbnailUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=400&q=80",
    tags: ["Sơ đồ tư duy", "Xmind", "CSS"],
    schoolYear: "2025-2026",
    visibility: VisibilityType.PUBLIC,
    uploadedBy: "GV. Hà Thị Minh Châu",
    uploadedByEmail: "th01pct@gmail.com",
    viewCount: 399,
    downloadCount: 330,
    createdAt: "2026-06-15T02:00:00Z",
    updatedAt: "2026-06-15T02:00:00Z"
  }
];

export const RESOURCE_TYPES = [
  { key: ResourceTypeKey.POWERPOINT, name: 'Bài giảng PowerPoint', description: 'Tài liệu trình chiếu định dạng .ppt, .pptx, hoặc .pdf phục vụ giảng dạy lý thuyết.', icon: 'Presentation' },
  { key: ResourceTypeKey.WORKSHEET, name: 'Phiếu học tập', description: 'Các file Word, PDF chứa câu hỏi, bài tập nhóm, hướng dẫn chuẩn bị bài ở nhà.', icon: 'FileText' },
  { key: ResourceTypeKey.TEST, name: 'Đề kiểm tra', description: 'Đề thi 15 phút, 1 tiết, giữa kỳ, cuối kỳ dạng trắc nghiệm/tự luận có kèm đáp án.', icon: 'Award' },
  { key: ResourceTypeKey.VIDEO, name: 'Video hướng dẫn', description: 'Các video kỹ năng số, thao tác thực hành phần mềm hoặc bài giảng mẫu sinh động.', icon: 'Video' },
  { key: ResourceTypeKey.IMAGE, name: 'Hình ảnh minh họa', description: 'Sơ đồ mạng, cấu tạo linh kiện phần cứng, biểu đồ hoặc infographic giáo dục.', icon: 'Image' },
  { key: ResourceTypeKey.PRACTICE, name: 'File thực hành', description: 'Dữ liệu Excel mẫu, file Python (.py), cơ sở dữ liệu Access, đề bài thực hành.', icon: 'Code' },
  { key: ResourceTypeKey.MINDMAP, name: 'Sơ đồ tư duy', description: 'Sơ đồ hệ thống hóa kiến thức tổng quát của bài học, giúp ghi nhớ nhanh.', icon: 'Network' }
];
