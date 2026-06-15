/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  FileText,
  Presentation,
  Award,
  Video,
  Image as ImageIcon,
  Code,
  Network,
  Upload,
  Search,
  ChevronRight,
  TrendingUp,
  Download,
  Eye,
  Calendar,
  Sparkles
} from 'lucide-react';
import { Resource, ResourceTypeKey, User, UserRole } from '../types';

interface DashboardViewProps {
  resources: Resource[];
  user: User;
  onNavigate: (route: string) => void;
  onViewResource: (res: Resource) => void;
}

export default function DashboardView({ resources, user, onNavigate, onViewResource }: DashboardViewProps) {
  const isTeacherOrAdmin = user.role === UserRole.ADMIN || user.role === UserRole.TEACHER;

  // Compute counts
  const totalCount = resources.length;
  const countByType = (type: ResourceTypeKey) => {
    return resources.filter(r => r.resourceTypeKey === type).length;
  };

  const gradeCount = (gradeId: string) => {
    return resources.filter(r => r.gradeId === gradeId).length;
  };

  // Get recent and popular items
  const recentResources = [...resources]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 4);

  const popularResources = [...resources]
    .sort((a, b) => b.downloadCount - a.downloadCount)
    .slice(0, 4);

  const statsTypes = [
    { key: ResourceTypeKey.POWERPOINT, name: 'Bài giảng PPT', count: countByType(ResourceTypeKey.POWERPOINT), color: 'from-orange-500 to-amber-500', bg: 'bg-orange-50 border-orange-150', text: 'text-orange-600', icon: Presentation },
    { key: ResourceTypeKey.WORKSHEET, name: 'Phiếu học tập', count: countByType(ResourceTypeKey.WORKSHEET), color: 'from-blue-500 to-indigo-500', bg: 'bg-blue-50 border-blue-150', text: 'text-blue-600', icon: FileText },
    { key: ResourceTypeKey.TEST, name: 'Đề kiểm tra', count: countByType(ResourceTypeKey.TEST), color: 'from-red-500 to-rose-500', bg: 'bg-red-50 border-red-150', text: 'text-red-600', icon: Award },
    { key: ResourceTypeKey.VIDEO, name: 'Video bổ trợ', count: countByType(ResourceTypeKey.VIDEO), color: 'from-violet-500 to-purple-500', bg: 'bg-purple-50 border-purple-150', text: 'text-purple-600', icon: Video },
    { key: ResourceTypeKey.IMAGE, name: 'Hình ảnh minh họa', count: countByType(ResourceTypeKey.IMAGE), color: 'from-green-500 to-emerald-500', bg: 'bg-green-50 border-green-150', text: 'text-green-600', icon: ImageIcon },
    { key: ResourceTypeKey.PRACTICE, name: 'Tệp thực hành', count: countByType(ResourceTypeKey.PRACTICE), color: 'from-cyan-500 to-teal-500', bg: 'bg-cyan-50 border-cyan-150', text: 'text-cyan-600', icon: Code },
    { key: ResourceTypeKey.MINDMAP, name: 'Sơ đồ tư duy', count: countByType(ResourceTypeKey.MINDMAP), color: 'from-fuchsia-500 to-pink-500', bg: 'bg-fuchsia-50 border-fuchsia-150', text: 'text-fuchsia-600', icon: Network },
  ];

  const getFormatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear()}`;
    } catch {
      return dateStr;
    }
  };

  return (
    <div id="dashboard-view" className="space-y-6">
      {/* 1. Welcome banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 rounded-2xl p-6 md:p-8 text-white shadow-xl relative overflow-hidden border border-slate-800">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500 rounded-full filter blur-3xl opacity-15 translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 right-1/4 w-60 h-60 bg-teal-500 rounded-full filter blur-3xl opacity-10 translate-y-1/3"></div>
        
        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center space-x-2 bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-xs font-bold inline-flex mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Thư viện Học liệu số Chuyển đổi số Trường học</span>
          </div>
          <h2 className="text-2xl md:text-3.5xl font-black font-display tracking-tight leading-none">
            Xin chào, {user.fullName}! 👋
          </h2>
          <p className="mt-2.5 text-slate-300 text-sm md:text-base leading-relaxed tracking-wide">
            Chào mừng bạn đến với kho học liệu điện tử đầy đủ nhất của Bộ môn Tin học THPT. 
            Học tập số hóa, nâng tầm giảng dạy và đồng hành cùng học sinh khám phá công nghệ mới.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {isTeacherOrAdmin && (
              <button
                id="btn-upload-landing"
                onClick={() => onNavigate('upload-form')}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-lg shadow-blue-500/20 transition-all cursor-pointer"
              >
                <Upload className="h-4 w-4" />
                <span>Số hóa tài liệu mới</span>
              </button>
            )}
            <button
              id="btn-explore-landing"
              onClick={() => onNavigate('resources')}
              className="inline-flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs px-5 py-3 rounded-xl border border-slate-700 transition-all cursor-pointer"
            >
              <Search className="h-4 w-4" />
              <span>Tra cứu thư viện</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. KPI Grids - Type counters */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest block font-sans">
            Dashboard học liệu theo loại ({totalCount})
          </h3>
          <span className="text-xs text-slate-500 font-bold">Cập nhập: thời gian thực</span>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {statsTypes.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.key}
                onClick={() => {
                  onNavigate('resources');
                }}
                className={`p-4 rounded-2xl border ${item.bg} hover:shadow-md transition-all cursor-pointer flex flex-col justify-between`}
              >
                <div className="flex items-center justify-between">
                  <div className={`p-2 rounded-xl bg-white shadow-sm ${item.text}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-mono font-medium text-slate-400">#Type</span>
                </div>
                <div className="mt-4">
                  <span className="text-2xl font-extrabold text-slate-900 font-mono tracking-tightblock leading-none">
                    {item.count}
                  </span>
                  <p className="text-slate-600 font-semibold text-[11px] mt-1.5 truncate">
                    {item.name}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Class Cards & Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { id: '10', title: 'Khối lớp 10', desc: 'Lập trình Python, thiết kế đồ họa vector Inkscape, mạng máy tính.', count: gradeCount('10'), slug: 'grade-10', color: 'from-blue-650 to-indigo-700', classes: 'border-l-4 border-blue-500' },
          { id: '11', title: 'Khối lớp 11', desc: 'Ngôn ngữ truy vấn SQL, Cơ sở dữ liệu Access, chỉnh sửa ảnh GIMP, biên tập video.', count: gradeCount('11'), slug: 'grade-11', color: 'from-emerald-600 to-teal-700', classes: 'border-l-4 border-emerald-500' },
          { id: '12', title: 'Khối lớp 12', desc: 'Trí tuệ nhân tạo (AI), giao thức mạng TCP/IP, lập trình thiết kế web với HTML5/CSS3.', count: gradeCount('12'), slug: 'grade-12', color: 'from-violet-600 to-purple-700', classes: 'border-l-4 border-violet-500' },
        ].map((block) => (
          <div
            key={block.slug}
            onClick={() => onNavigate(block.slug)}
            className={`bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer ${block.classes} flex flex-col justify-between group`}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 font-bold font-mono">CHƯƠNG TRÌNH</span>
                <span className="bg-slate-50 text-slate-600 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border border-slate-100">
                  {block.count} học liệu
                </span>
              </div>
              <h4 className="text-base font-extrabold text-slate-900 mt-3 group-hover:text-blue-600 transition-colors">
                {block.title}
              </h4>
              <p className="text-slate-500 text-xs mt-1.5 leading-relaxed font-medium">
                {block.desc}
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-50 flex items-center justify-between text-blue-600 font-bold text-xs">
              <span>Khám phá bài học & file</span>
              <ChevronRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

      {/* 4. Split panel: Top downloaded vs Recently added */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Popular items */}
        <div className="bg-white p-5 border border-slate-150 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest flex items-center">
              <TrendingUp className="h-4.5 w-4.5 text-blue-600 mr-2" />
              <span>Học liệu được tải nhiều nhất</span>
            </h3>
            <button onClick={() => onNavigate('resources')} className="text-xs text-blue-600 font-bold hover:underline cursor-pointer">
              Xem tất cả
            </button>
          </div>

          <div className="space-y-4">
            {popularResources.map((item) => (
              <div
                key={item.id}
                onClick={() => onViewResource(item)}
                className="flex items-center space-x-3 p-2.5 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors group"
              >
                <div className="h-12 w-12 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden flex-shrink-0 relative">
                  <img src={item.thumbnailUrl} alt="" className="h-full w-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-slate-800 truncate group-hover:text-blue-600 duration-200">
                    {item.title}
                  </h4>
                  <div className="flex items-center space-x-2 text-[10px] text-slate-500 mt-1 font-semibold">
                    <span>Lớp {item.gradeId}</span>
                    <span>•</span>
                    <span className="text-blue-500">{item.uploadedBy}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1 text-xs text-slate-500 font-mono font-bold">
                    <Download className="h-3.5 w-3.5 text-blue-500" />
                    <span>{item.downloadCount}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-xs text-slate-500 font-mono font-bold">
                    <Eye className="h-3.5 w-3.5 text-slate-400" />
                    <span>{item.viewCount}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recently uploaded items */}
        <div className="bg-white p-5 border border-slate-150 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest flex items-center">
              <Calendar className="h-4.5 w-4.5 text-emerald-600 mr-2" />
              <span>Học liệu mới tải lên gần đây</span>
            </h3>
            <button onClick={() => onNavigate('resources')} className="text-xs text-blue-600 font-bold hover:underline cursor-pointer">
              Xem tất cả
            </button>
          </div>

          <div className="space-y-4">
            {recentResources.map((item) => (
              <div
                key={item.id}
                onClick={() => onViewResource(item)}
                className="flex items-center space-x-3 p-2.5 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors group"
              >
                <div className="h-12 w-12 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden flex-shrink-0 relative">
                  <img src={item.thumbnailUrl} alt="" className="h-full w-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-slate-800 truncate group-hover:text-blue-600 duration-200">
                    {item.title}
                  </h4>
                  <div className="flex items-center space-x-2 text-[10px] text-slate-500 mt-1 font-semibold">
                    <span>Lớp {item.gradeId}</span>
                    <span>•</span>
                    <span className="text-teal-500">{getFormatDate(item.createdAt)}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded-md font-bold tracking-wide">
                    {item.resourceTypeKey.toUpperCase()}
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400 transform group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
