/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  FileText,
  Presentation,
  Award,
  Video,
  Image as ImageIcon,
  Code,
  Network,
  Download,
  Eye,
  Trash2,
  Edit2,
  Share2,
  Calendar,
  Lock,
  Globe,
  User
} from 'lucide-react';
import { Resource, ResourceTypeKey, VisibilityType, User as UserType, UserRole } from '../types';

interface ResourceCardProps {
  key?: string;
  resource: Resource;
  user: UserType;
  onView: (res: Resource) => void;
  onEdit: (res: Resource) => void;
  onDelete: (id: string) => void;
}

export default function ResourceCard({ resource, user, onView, onEdit, onDelete }: ResourceCardProps) {
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);

  // Check editing / deleting permissions or admin roles
  const canModify =
    user.role === UserRole.ADMIN ||
    (user.role === UserRole.TEACHER && resource.uploadedByEmail === user.email);

  const getFormatSize = (bytes: number) => {
    if (bytes === 0) return 'URL';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const getFormatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear()}`;
    } catch {
      return dateStr;
    }
  };

  const getTypeIcon = (key: ResourceTypeKey) => {
    switch (key) {
      case ResourceTypeKey.POWERPOINT:
        return <Presentation className="h-4 w-4 text-orange-500" />;
      case ResourceTypeKey.WORKSHEET:
        return <FileText className="h-4 w-4 text-blue-500" />;
      case ResourceTypeKey.TEST:
        return <Award className="h-4 w-4 text-red-500" />;
      case ResourceTypeKey.VIDEO:
        return <Video className="h-4 w-4 text-purple-500" />;
      case ResourceTypeKey.IMAGE:
        return <ImageIcon className="h-4 w-4 text-green-500" />;
      case ResourceTypeKey.PRACTICE:
        return <Code className="h-4 w-4 text-cyan-500" />;
      case ResourceTypeKey.MINDMAP:
        return <Network className="h-4 w-4 text-fuchsia-500" />;
      default:
        return <FileText className="h-4 w-4 text-slate-500" />;
    }
  };

  const getTypeText = (key: ResourceTypeKey) => {
    switch (key) {
      case ResourceTypeKey.POWERPOINT:
        return 'Slide Bài Giảng';
      case ResourceTypeKey.WORKSHEET:
        return 'Phiếu Học Tập';
      case ResourceTypeKey.TEST:
        return 'Đề Kiểm Tra';
      case ResourceTypeKey.VIDEO:
        return 'Video Bổ Trợ';
      case ResourceTypeKey.IMAGE:
        return 'Hình Minh Họa';
      case ResourceTypeKey.PRACTICE:
        return 'File Thực Hành';
      case ResourceTypeKey.MINDMAP:
        return 'Sơ Đồ Tư Duy';
      default:
        return 'Tài Liệu Hướng Dẫn';
    }
  };

  const getVisibilityBadge = (type: VisibilityType) => {
    switch (type) {
      case VisibilityType.PRIVATE:
        return (
          <span className="flex items-center space-x-1 text-[9px] bg-red-100 text-red-700 px-1.5 py-0.5 rounded font-bold">
            <Lock className="h-2.5 w-2.5" />
            <span>Riêng tư</span>
          </span>
        );
      case VisibilityType.STUDENT_VIEW:
        return (
          <span className="flex items-center space-x-1 text-[9px] bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded font-bold">
            <Eye className="h-2.5 w-2.5 text-amber-600" />
            <span>HS xem</span>
          </span>
        );
      case VisibilityType.STUDENT_DOWN:
        return (
          <span className="flex items-center space-x-1 text-[9px] bg-sky-100 text-sky-700 px-1.5 py-0.5 rounded font-bold">
            <Download className="h-2.5 w-2.5 text-sky-600" />
            <span>HS tải</span>
          </span>
        );
      case VisibilityType.PUBLIC:
        return (
          <span className="flex items-center space-x-1 text-[9px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded font-bold">
            <Globe className="h-2.5 w-2.5 text-emerald-650" />
            <span>Công khai</span>
          </span>
        );
    }
  };

  const handleDownload = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const response = await fetch(`/api/resources/${resource.id}/download`, {
        method: 'POST',
        headers: {
          'x-user-email': user.email,
          'x-user-name': user.fullName
        }
      });
      if (response.ok) {
        // Increment client counter and redirect file
        resource.downloadCount += 1;
        window.location.href = resource.fileUrl;
      }
    } catch (e) {
      // Direct asset anchor fallback
      window.location.href = resource.fileUrl;
    }
  };

  return (
    <div
      onClick={() => onView(resource)}
      id={`res-card-${resource.id}`}
      className="bg-white border border-slate-150 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 md:cursor-pointer flex flex-col group h-full relative"
    >
      {/* Visual media banner */}
      <div className="h-36 relative overflow-hidden bg-slate-900 shrink-0">
        <img
          src={resource.thumbnailUrl}
          alt={resource.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

        {/* Floating Top indicators */}
        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5 z-10">
          <span className="bg-slate-900/90 text-white font-bold font-sans text-[10px] px-2 py-0.5 rounded-lg border border-slate-700 flex items-center space-x-1 select-none">
            {getTypeIcon(resource.resourceTypeKey)}
            <span>{getTypeText(resource.resourceTypeKey)}</span>
          </span>
        </div>

        <div className="absolute top-2.5 right-2.5 z-10">
          {getVisibilityBadge(resource.visibility)}
        </div>

        {/* Floating Grade badge */}
        <div className="absolute bottom-2.5 left-3 bg-blue-600/95 text-white font-bold text-[10px] uppercase font-sans tracking-tight px-2 py-0.5 rounded-md border border-blue-500 block">
          Tin học {resource.gradeId}
        </div>
      </div>

      {/* Narrative container */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          {/* Title */}
          <h3 className="text-xs font-extrabold text-slate-900 group-hover:text-blue-600 duration-200 line-clamp-2 leading-snug">
            {resource.title}
          </h3>

          {/* Description */}
          <p className="text-slate-500 text-[11px] leading-relaxed line-clamp-2 font-medium tracking-wide">
            {resource.description || 'Không có mô tả chi tiết cho học liệu này.'}
          </p>

          {/* Tag Pill collection */}
          <div className="flex flex-wrap gap-1 pt-1">
            {resource.tags.slice(0, 3).map((tag, idx) => (
              <span key={idx} className="bg-slate-50 text-slate-500 text-[9px] font-bold px-1.5 py-0.2 rounded border border-slate-100 uppercase tracking-wider">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Metadata and action footer triggers */}
        <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between">
          <div className="flex items-center space-x-1.5 min-w-0">
            <div className="h-5.5 w-5.5 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600">
              <User className="h-3 w-3" />
            </div>
            <span className="text-[10px] font-bold text-slate-600 truncate max-w-[100px]" title={resource.uploadedBy}>
              {resource.uploadedBy}
            </span>
          </div>

          <div className="flex items-center space-x-2.5 text-[10px] text-slate-500 font-mono font-bold select-none">
            <span className="flex items-center" title="Số lượt xem">
              <Eye className="h-3.5 w-3.5 mr-0.5 text-slate-400" />
              <span>{resource.viewCount}</span>
            </span>
            <span className="flex items-center" title="Số lượt tải xuống">
              <Download className="h-3.5 w-3.5 mr-0.5 text-blue-500" />
              <span>{resource.downloadCount}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Admin actions overlay bar */}
      {canModify && (
        <div className="absolute right-2 bottom-12 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 backdrop-blur scale-90 py-1 px-1.5 rounded-lg border border-slate-150 z-20">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit(resource);
            }}
            className="p-1 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded transition-colors"
            title="Chỉnh sửa chi tiết"
          >
            <Edit2 className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowConfirmDelete(true);
            }}
            className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded transition-colors"
            title="Xóa tệp học liệu"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Localized Delete Confirmation inside Card to keep UX pristine */}
      {showConfirmDelete && (
        <div className="absolute inset-0 bg-slate-950/90 flex flex-col items-center justify-center p-4 text-center z-30 animate-fade-in rounded-2xl select-none">
          <Trash2 className="h-8 w-8 text-red-500 mb-2" />
          <h4 className="text-white text-xs font-bold leading-snug">Xác nhận xóa tài liệu?</h4>
          <p className="text-slate-400 text-[10px] mt-1 max-w-xs leading-normal">
            Hành động này không thể hoàn tác, file tương ứng sẽ bị gỡ khỏi máy chủ.
          </p>
          <div className="mt-4 flex space-x-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowConfirmDelete(false);
              }}
              className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-[10px] font-bold"
            >
              Hủy bỏ
            </button>
            <button
              id={`btn-del-confirm-${resource.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onDelete(resource.id);
                setShowConfirmDelete(false);
              }}
              className="px-2.5 py-1.5 bg-red-650 hover:bg-red-700 text-white rounded-lg text-[10px] font-bold shadow-md shadow-red-500/10"
            >
              Xác nhận xóa
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
