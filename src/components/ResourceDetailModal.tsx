/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  X,
  Download,
  Link as LinkIcon,
  Calendar,
  User,
  Eye,
  Tag,
  BookOpen,
  Award,
  Video,
  Presentation,
  FileText,
  Code,
  Network,
  QrCode,
  Check,
  FileDown
} from 'lucide-react';
import { Resource, ResourceTypeKey, VisibilityType, User as UserType } from '../types';

interface ResourceDetailModalProps {
  resource: Resource;
  user: UserType;
  onClose: () => void;
  onRefreshList: () => void;
}

export default function ResourceDetailModal({ resource, user, onClose, onRefreshList }: ResourceDetailModalProps) {
  const [copied, setCopied] = useState(false);
  const [showQr, setShowQr] = useState(false);

  // Trigger server-side view counter increment on load
  useEffect(() => {
    fetch(`/api/resources/${resource.id}/view`, { method: 'POST' })
      .then(res => {
        if (res.ok) {
          resource.viewCount += 1;
        }
      })
      .catch(() => {});
  }, [resource.id]);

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
      return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear()} - ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
    } catch {
      return dateStr;
    }
  };

  const getTypeText = (key: ResourceTypeKey) => {
    switch (key) {
      case ResourceTypeKey.POWERPOINT:
        return 'Slide Bài Giảng PowerPoint';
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
    }
  };

  // Generate direct link
  const directLink = `${window.location.origin}${resource.fileUrl}`;
  
  // QR Server link
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(directLink)}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(directLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    fetch(`/api/resources/${resource.id}/download`, {
      method: 'POST',
      headers: {
        'x-user-email': user.email,
        'x-user-name': user.fullName
      }
    }).then(() => {
      // Refresh statistics counts
      resource.downloadCount += 1;
      onRefreshList();
      window.location.href = resource.fileUrl;
    }).catch(() => {
      window.location.href = resource.fileUrl;
    });
  };

  return (
    <div id="resource-detail-backdrop" className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col border border-slate-100 animate-slide-up select-none">
        {/* Header toolbar */}
        <div className="p-4 md:px-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center space-x-2.5">
            <span className="text-[10px] uppercase font-bold px-2 py-1 bg-blue-100 text-blue-700 rounded-lg">
              Tin học {resource.gradeId}
            </span>
            <span className="text-slate-450 text-xs">|</span>
            <span className="text-slate-500 text-xs font-bold font-mono">
              {resource.fileName} ({getFormatSize(resource.fileSize)})
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-slate-200/80 rounded-full text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Core content drawer scrolling panel */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-12 gap-6 scrollbar-thin">
          
          {/* LEFT: File visual dynamic preview (col 7) */}
          <div className="md:col-span-7 space-y-4">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block mb-1">Xem trước học liệu</span>
            
            <div className="bg-slate-900 rounded-2xl aspect-[4/3] relative overflow-hidden border border-slate-950 flex flex-col items-center justify-center text-white shadow-inner">
              {/* Image Preview */}
              {resource.fileType.startsWith('image/') ? (
                <img src={resource.thumbnailUrl} alt="Preview" className="w-full h-full object-contain" />
              ) : resource.resourceTypeKey === ResourceTypeKey.VIDEO ? (
                /* Video mockup player */
                <div className="relative w-full h-full flex flex-col items-center justify-center">
                  <img src={resource.thumbnailUrl} alt="Video cover" className="absolute inset-0 w-full h-full object-cover opacity-35" />
                  <div className="absolute inset-0 bg-slate-950/40"></div>
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="h-14 w-14 rounded-full bg-blue-600/90 text-white flex items-center justify-center shadow-lg hover:scale-105 duration-250 cursor-pointer mb-3 border border-blue-400">
                      <Video className="h-6 w-6 ml-0.5 fill-white" />
                    </div>
                    <span className="text-xs font-bold text-slate-200">Bấm để phát Video hướng dẫn mầm sạch</span>
                    <span className="text-[10px] font-mono text-slate-400 mt-1">Dung lượng: {getFormatSize(resource.fileSize)}</span>
                  </div>
                </div>
              ) : resource.resourceTypeKey === ResourceTypeKey.POWERPOINT ? (
                /* Slideshow carousel mockup */
                <div className="p-6 text-center space-y-3 flex flex-col items-center justify-center w-full h-full bg-gradient-to-br from-orange-950/20 to-slate-900">
                  <Presentation className="h-16 w-16 text-orange-500" />
                  <h4 className="text-sm font-bold text-orange-100 uppercase tracking-wider">{resource.title}</h4>
                  <div className="text-xs text-slate-400 font-medium">Bản trình bày PowerPoint {resource.schoolYear}</div>
                  <div className="bg-slate-800 border border-slate-700/60 p-2.5 rounded-xl w-60 text-[10px] font-mono text-slate-400 mt-4">
                    [Trang 1/24]: Giới thiệu mục tiêu bài giảng môn học...
                  </div>
                </div>
              ) : (
                /* PDF and generic document mockup */
                <div className="p-6 text-center space-y-4 flex flex-col items-center justify-center">
                  <FileText className="h-16 w-16 text-blue-500 animate-pulse" />
                  <div>
                    <h4 className="text-sm font-bold truncate max-w-sm text-slate-200">{resource.fileName}</h4>
                    <span className="text-[10px] font-mono text-slate-500 mt-1 uppercase block">{resource.fileType}</span>
                  </div>
                  <div className="text-xs text-slate-400 max-w-xs leading-normal">
                    Hệ thống tự động sẵn sàng kết nối. Bấm nút dưới để tải tệp định dạng gốc.
                  </div>
                </div>
              )}
            </div>

            {/* Tags collection */}
            <div>
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block mb-2">Thẻ từ khóa lưu trữ</span>
              <div className="flex flex-wrap gap-1.5">
                {resource.tags.map((tag, idx) => (
                  <span key={idx} className="bg-blue-50 text-blue-700 text-xs font-bold px-2.5 py-1 rounded-lg border border-blue-100 flex items-center">
                    <Tag className="h-3 w-3 mr-1 text-blue-500" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Meta specifications, Share QR (col 5) */}
          <div className="md:col-span-5 space-y-5">
            <div>
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block mb-1">Mô tả học liệu</span>
              <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                {resource.title}
              </h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed font-semibold">
                {resource.description || 'Học liệu giảng dạy Tin học THPT chuyên đề bám sát khung ma trận GDPT mới.'}
              </p>
            </div>

            {/* Properties specification grid list */}
            <div>
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block mb-2">Thông số tệp hành chính</span>
              <div className="bg-slate-50 border border-slate-150 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center text-slate-500 font-semibold">
                    <User className="h-4 w-4 mr-2 text-slate-400" />
                    <span>Người tải lên:</span>
                  </div>
                  <span className="font-extrabold text-slate-800">{resource.uploadedBy}</span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center text-slate-500 font-semibold">
                    <Calendar className="h-4 w-4 mr-2 text-slate-400" />
                    <span>Ngày tạo lập:</span>
                  </div>
                  <span className="font-extrabold text-slate-800 font-mono">{getFormatDate(resource.createdAt)}</span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center text-slate-500 font-semibold">
                    <Eye className="h-4 w-4 mr-2 text-slate-400" />
                    <span>Lượt xem:</span>
                  </div>
                  <span className="font-extrabold text-slate-800 font-mono">{resource.viewCount} lượt</span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center text-slate-500 font-semibold">
                    <FileDown className="h-4 w-4 mr-2 text-slate-400" />
                    <span>Lượt tải:</span>
                  </div>
                  <span className="font-extrabold text-slate-800 font-mono">{resource.downloadCount} lượt</span>
                </div>
              </div>
            </div>

            {/* Quick Share section */}
            <div className="space-y-2 border-t border-slate-100 pt-4">
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">Chia sẻ & Tải về nhanh</span>
              
              <div className="flex space-x-2">
                <button
                  onClick={handleCopyLink}
                  className="flex-1 inline-flex items-center justify-center space-x-2 py-2 px-3 border border-slate-250 hover:bg-slate-50 rounded-xl text-xs font-bold text-slate-700 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-500" />
                      <span className="text-emerald-600">Đã sao chép</span>
                    </>
                  ) : (
                    <>
                      <LinkIcon className="h-4 w-4 text-slate-500" />
                      <span>Sao chép Liên kết</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => setShowQr(!showQr)}
                  className={`py-2 px-3 border rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition-all cursor-pointer ${
                    showQr
                      ? 'bg-blue-50 border-blue-200 text-blue-700'
                      : 'border-slate-250 hover:bg-slate-50 text-slate-700'
                  }`}
                  title="Tạo mã QR chia sẻ nhanh"
                >
                  <QrCode className="h-4 w-4" />
                  <span>{showQr ? 'Ẩn mã QR' : 'Mã QR'}</span>
                </button>
              </div>

              {/* Collapsible QR Code Frame */}
              {showQr && (
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col items-center justify-center text-center space-y-2 animate-fade-in">
                  <div className="bg-white p-2.5 rounded-xl border border-slate-150 inline-block shadow-sm">
                    <img src={qrCodeUrl} alt="Quick QR code link to download" className="h-32 w-32 object-contain" />
                  </div>
                  <p className="text-[11px] text-slate-600 font-bold max-w-xs leading-normal">
                    Học sinh đưa điện thoại quét mã trên màn hình chiếu/tivi để tải trực tiếp file về lưu cá nhân.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footing download trigger banner */}
        <div className="p-4 md:px-6 border-t border-slate-100 flex items-center justify-end bg-slate-50/50 space-x-3">
          <button
            onClick={onClose}
            className="py-2.5 px-4 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-bold rounded-xl transition-colors cursor-pointer"
          >
            Đóng bảng
          </button>
          
          <button
            onClick={handleDownload}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white font-extrabold text-xs px-5 py-2.5 rounded-xl shadow-md shadow-blue-500/15 transition-all cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>TẢI TỆP HỌC LIỆU GỐC</span>
          </button>
        </div>
      </div>
    </div>
  );
}
