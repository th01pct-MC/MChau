/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum UserRole {
  ADMIN = 'admin',
  TEACHER = 'teacher', // Giáo viên
  STUDENT = 'student' // Học sinh
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  avatar?: string;
  createdAt: string;
}

export interface Grade {
  id: string;
  name: string; // Tin học 10, 11, 12
  description?: string;
}

export interface Topic {
  id: string;
  gradeId: string;
  name: string;
  description?: string;
  orderNumber: number;
}

export interface Lesson {
  id: string;
  topicId: string;
  gradeId: string; // denormalized for speed
  name: string;
  description?: string;
  orderNumber: number;
}

export enum ResourceTypeKey {
  POWERPOINT = 'powerpoint',     // Bài giảng PowerPoint
  WORKSHEET = 'worksheet',       // Phiếu học tập
  TEST = 'test',                 // Đề kiểm tra
  VIDEO = 'video',               // Video hướng dẫn
  IMAGE = 'image',               // Hình ảnh minh họa
  PRACTICE = 'practice',         // File thực hành
  MINDMAP = 'mindmap'            // Sơ đồ tư duy
}

export interface ResourceType {
  key: ResourceTypeKey;
  name: string;
  description: string;
  icon: string;
}

export enum VisibilityType {
  PRIVATE = 'private',         // Chỉ giáo viên xem
  STUDENT_VIEW = 'student',    // Học sinh được xem
  STUDENT_DOWN = 'download',   // Học sinh được tải xuống
  PUBLIC = 'public'            // Công khai toàn hệ thống
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  gradeId: string;
  topicId: string;
  lessonId: string;
  resourceTypeKey: ResourceTypeKey;
  fileName: string;
  fileUrl: string; // URL to download
  fileType: string; // Mime-type
  fileSize: number; // in bytes
  thumbnailUrl?: string;
  tags: string[];
  schoolYear: string;
  visibility: VisibilityType;
  uploadedBy: string; // Name of teacher/uploader
  uploadedByEmail: string;
  viewCount: number;
  downloadCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ActivityLog {
  id: string;
  userId: string;
  userEmail: string;
  userFullName: string;
  action: string;
  resourceId?: string;
  resourceTitle?: string;
  createdAt: string;
}

export interface Collection {
  id: string;
  name: string;
  description?: string;
  createdBy: string;
  createdByEmail: string;
  resourceIds: string[];
  createdAt: string;
}
