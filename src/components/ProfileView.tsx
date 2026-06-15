/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { User, Mail, Calendar, Key, BadgeCheck, FileText, LayoutList, Eye, Download, Shield } from 'lucide-react';
import { User as UserType, Resource, UserRole } from '../types';

interface ProfileViewProps {
  user: UserType;
  resources: Resource[];
  onViewResource: (res: Resource) => void;
}

export default function ProfileView({ user, resources, onViewResource }: ProfileViewProps) {
  // Filter resources uploaded by this user
  const myResources = resources.filter(r => r.uploadedByEmail === user.email);

  const getRoleName = (role: UserRole) => {
    switch (role) {
      case UserRole.ADMIN: return 'Ban Giám Hiệu / Quản trị viên (Admin)';
      case UserRole.TEACHER: return 'Giáo viên bộ môn Tin học';
      case UserRole.STUDENT: return 'Học sinh phổ thông';
    }
  };

  return (
    <div id="profile-companion" className="max-w-4xl mx-auto space-y-6 select-none animate-fade-in">
      
      {/* 1. Profile information card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 select-none">
          {/* Avatar sphere */}
          <div className="h-20 w-20 rounded-2xl bg-blue-105 border border-slate-200 overflow-hidden flex-shrink-0 flex items-center justify-center text-blue-600 font-bold text-3xl">
            {user.avatar ? (
              <img src={user.avatar} alt="Avatar profile" className="h-full w-full object-cover" />
            ) : (
              <span>{user.fullName.charAt(0)}</span>
            )}
          </div>

          {/* Text particulars */}
          <div className="space-y-3.5 flex-1 text-center md:text-left">
            <div>
              <div className="flex flex-col md:flex-row md:items-center gap-2 justify-center md:justify-start">
                <h3 className="text-xl font-extrabold text-slate-900">{user.fullName}</h3>
                <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full inline-flex self-center">
                  #{user.role.toUpperCase()}
                </span>
              </div>
              <p className="text-slate-500 text-xs font-semibold mt-1">
                {getRoleName(user.role)}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-semibold leading-none">
              <div className="flex items-center space-x-2 text-slate-650 justify-center md:justify-start">
                <Mail className="h-4 w-4 text-slate-400" />
                <span>Email: <span className="text-slate-900 font-bold select-all">{user.email}</span></span>
              </div>

              <div className="flex items-center space-x-2 text-slate-650 justify-center md:justify-start">
                <Calendar className="h-4 w-4 text-slate-400" />
                <span>Tham gia: <span className="text-slate-900 font-bold">{new Date(user.createdAt).toLocaleDateString('vi-VN')}</span></span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. My uploaded documents portfolio */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-1">
          <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-widest flex items-center">
            <LayoutList className="h-4.5 w-4.5 text-blue-605 mr-2" />
            <span>Danh mục học liệu tôi đã đăng tải ({myResources.length})</span>
          </h3>
          <span className="text-[10px] font-mono text-slate-400">Hồ sơ cá nhân</span>
        </div>

        {myResources.length === 0 ? (
          <div className="py-12 text-center text-slate-400 text-xs font-medium">
            Bạn chưa đăng tải tệp tài liệu nào lên hệ thống.
          </div>
        ) : (
          <div className="space-y-3">
            {myResources.map((res) => (
              <div
                key={res.id}
                onClick={() => onViewResource(res)}
                className="p-3 border border-slate-150 rounded-2xl hover:border-blue-300 hover:bg-slate-50/50 transition-all md:cursor-pointer flex items-center justify-between group bg-slate-50/10"
              >
                <div className="flex items-center min-w-0 mr-4">
                  <div className="h-9 w-9 bg-slate-105 rounded-xl border border-slate-150 flex items-center justify-center shrink-0 text-slate-500">
                    <FileText className="h-4.5 w-4.5" />
                  </div>
                  <div className="ml-3 min-w-0">
                    <h4 className="text-xs font-bold text-slate-800 truncate block leading-tight">{res.title}</h4>
                    <p className="text-[10px] text-slate-400 leading-none mt-1 font-semibold">Tập tin: {res.fileName}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 shrink-0 font-mono text-[10px] font-bold text-slate-450">
                  <span className="flex items-center">
                    <Eye className="h-3.5 w-3.5 mr-1" />
                    <span>{res.viewCount}</span>
                  </span>
                  <span className="flex items-center">
                    <Download className="h-3.5 w-3.5 mr-1 text-blue-500" />
                    <span>{res.downloadCount}</span>
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onViewResource(res);
                    }}
                    className="p-1 px-2.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg text-slate-650 font-bold transition-colors cursor-pointer"
                  >
                    Xem
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 3. Operational instructions note */}
      <div className="bg-slate-50 p-4 border border-slate-150 rounded-2xl flex items-start space-x-2.5 select-none">
        <Shield className="h-5 w-5 text-indigo-500 shrink-0 mt-0.5" />
        <div className="space-y-0.8">
          <span className="text-xs font-bold text-slate-900 block leading-tight">Quyền hạn cá nhân</span>
          <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">
            Tài liệu thuộc hồ sơ của bạn được hệ thống kiểm tra đối chiếu an toàn. 
            Bạn có toàn quyền thay đổi chi tiết, mô tả, từ khóa bọc thẻ, hoặc gỡ bỏ hoàn toàn học tài liệu khỏi máy chủ.
          </p>
        </div>
      </div>

    </div>
  );
}
