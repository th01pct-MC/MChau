/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, LogOut, User, Bell, ChevronDown, Award, HelpCircle } from 'lucide-react';
import { User as UserType, UserRole } from '../types';

interface NavbarProps {
  user: UserType;
  onLogout: () => void;
  searchTerm: string;
  onSearchChange: (val: string) => void;
  onNavigate: (route: string) => void;
}

export default function Navbar({ user, onLogout, searchTerm, onSearchChange, onNavigate }: NavbarProps) {
  const [showDropdown, setShowDropdown] = useState(false);

  const getRoleBadgeColor = (role: UserRole) => {
    switch (role) {
      case UserRole.ADMIN:
        return 'bg-red-500 hover:bg-red-600 text-white';
      case UserRole.TEACHER:
        return 'bg-emerald-500 hover:bg-emerald-600 text-white';
      case UserRole.STUDENT:
        return 'bg-amber-500 hover:bg-amber-600 text-white';
      default:
        return 'bg-slate-500 text-white';
    }
  };

  const getRoleName = (role: UserRole) => {
    switch (role) {
      case UserRole.ADMIN:
        return 'Quản trị viên (Admin)';
      case UserRole.TEACHER:
        return 'Giáo viên';
      case UserRole.STUDENT:
        return 'Học sinh';
      default:
        return 'Khách';
    }
  };

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-40 h-16 px-4 md:px-6 flex items-center justify-between shadow-sm">
      {/* Brand logo/text for small layout */}
      <div className="flex items-center space-x-3 md:hidden">
        <span className="text-blue-600 font-extrabold text-lg tracking-tight">KHL TIN HỌC</span>
      </div>

      <div className="hidden md:flex flex-col select-none">
        <span className="text-[10px] text-slate-450 font-extrabold tracking-widest uppercase leading-none font-display">HỆ THỐNG HỌC LIỆU SỐ</span>
        <span className="text-sm font-black text-slate-850 uppercase tracking-tight font-display mt-0.5">Trường THPT Phan Châu Trinh</span>
      </div>

      {/* Global Search Interface */}
      <div className="flex-1 max-w-md mx-4 lg:mx-12">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Tìm kiếm nhanh tên tài liệu, tác giả, bài học..."
            value={searchTerm}
            onChange={(e) => {
              onSearchChange(e.target.value);
              if (e.target.value) {
                // Instantly navigate to general resources view when search begins
                onNavigate('resources');
              }
            }}
            className="block w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-slate-900 bg-slate-50 focus:bg-white"
          />
        </div>
      </div>

      {/* Notifications, Guide & Profile Drawer */}
      <div className="flex items-center space-x-3">
        <button
          onClick={() => onNavigate('guide')}
          className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer relative"
          title="Hướng dẫn sử dụng"
        >
          <HelpCircle className="h-5 w-5" />
        </button>

        <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>

        {/* User profile button */}
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center space-x-2 p-1.5 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer select-none"
          >
            <div className="h-8 w-8 rounded-lg overflow-hidden bg-blue-100 border border-slate-200 flex-shrink-0">
              {user.avatar ? (
                <img src={user.avatar} alt="Avatar" className="h-full w-full object-cover" />
              ) : (
                <div className="h-full w-full flex items-center justify-center text-blue-600 font-bold text-sm">
                  {user.fullName.charAt(0)}
                </div>
              )}
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-bold text-slate-700 leading-tight block truncate max-w-[120px]">
                {user.fullName}
              </span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold inline-block self-start mt-0.5 ${getRoleBadgeColor(user.role)}`}>
                {getRoleName(user.role)}
              </span>
            </div>
            <ChevronDown className="h-4 w-4 text-slate-400 hidden sm:block" />
          </button>

          {showDropdown && (
            <>
              <div className="fixed inset-0 z-30" onClick={() => setShowDropdown(false)}></div>
              <div className="absolute right-0 mt-2 w-56 rounded-xl bg-white border border-slate-100 shadow-xl py-2 z-40">
                <div className="px-4 py-2 border-b border-slate-100">
                  <p className="text-xs text-slate-400 font-semibold uppercase leading-normal">
                    Tài khoản hoạt động
                  </p>
                  <p className="text-sm font-bold text-slate-800 truncate select-all">
                    {user.fullName}
                  </p>
                  <p className="text-xs text-slate-500 truncate select-all">
                    {user.email}
                  </p>
                </div>
                <div className="py-1">
                  <button
                    onClick={() => {
                      setShowDropdown(false);
                      onNavigate('profile');
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-slate-900 flex items-center space-x-2 cursor-pointer"
                  >
                    <User className="h-4 w-4 text-slate-400" />
                    <span>Hồ sơ cá nhân</span>
                  </button>
                  <button
                    onClick={() => {
                      setShowDropdown(false);
                      onNavigate('guide');
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-slate-900 flex items-center space-x-2 cursor-pointer"
                  >
                    <HelpCircle className="h-4 w-4 text-slate-400" />
                    <span>Hướng dẫn sử dụng</span>
                  </button>
                </div>
                <div className="border-t border-slate-100 my-1"></div>
                <div className="py-1">
                  <button
                    onClick={() => {
                      setShowDropdown(false);
                      onLogout();
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 hover:text-red-700 flex items-center space-x-2 cursor-pointer font-semibold"
                  >
                    <LogOut className="h-4 w-4 text-red-500" />
                    <span>Đăng xuất tài khoản</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
