/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  LayoutDashboard,
  FolderOpen,
  GraduationCap,
  UploadCloud,
  BarChart3,
  BookOpen,
  History,
  FolderHeart,
  HelpCircle,
  LogOut,
  User,
  Settings
} from 'lucide-react';
import { User as UserType, UserRole } from '../types';

interface SidebarProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  user: UserType;
  onLogout: () => void;
}

export default function Sidebar({ currentRoute, onNavigate, user, onLogout }: SidebarProps) {
  const isTeacherOrAdmin = user.role === UserRole.ADMIN || user.role === UserRole.TEACHER;

  const menuItems = [
    { id: 'dashboard', name: 'Tổng quan hệ thống', icon: LayoutDashboard },
    { id: 'resources', name: 'Kho học liệu chung', icon: FolderOpen },
  ];

  const gradeItems = [
    { id: 'grade-10', name: 'Học liệu Lớp 10', icon: GraduationCap, grade: '10' },
    { id: 'grade-11', name: 'Học liệu Lớp 11', icon: GraduationCap, grade: '11' },
    { id: 'grade-12', name: 'Học liệu Lớp 12', icon: GraduationCap, grade: '12' },
  ];

  const toolsItems = [
    { id: 'collections', name: 'Bộ sưu tập dạy học', icon: FolderHeart },
    { id: 'statistics', name: 'Thống kê & Báo cáo', icon: BarChart3 },
  ];

  const systemItems = [
    { id: 'logs', name: 'Nhật ký hệ thống', icon: History, adminOnly: true },
    { id: 'guide', name: 'Hướng dẫn sử dụng', icon: HelpCircle },
  ];

  const getIsActive = (itemId: string) => {
    return currentRoute === itemId;
  };

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-[calc(100vh-4rem)] border-r border-slate-800 select-none hidden md:flex flex-shrink-0">
      {/* Branding section */}
      <div className="p-5 border-b border-slate-800 flex items-center space-x-3 bg-slate-950/40">
        <div className="bg-blue-600 p-2 rounded-xl text-white">
          <BookOpen className="h-5 w-5" />
        </div>
        <div>
          <h1 className="font-extrabold text-sm text-white tracking-tight">KHO HỌC LIỆU TIN</h1>
          <p className="text-[10px] text-slate-400 font-medium font-mono leading-none mt-1">v1.2.0 - Active</p>
        </div>
      </div>

      {/* Menus List */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6 scrollbar-thin">
        {/* Core items */}
        <div>
          <ul className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = getIsActive(item.id);
              return (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                      active
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/10'
                        : 'hover:bg-slate-800/60 hover:text-white text-slate-400'
                    }`}
                  >
                    <Icon className={`h-4.5 w-4.5 ${active ? 'text-white' : 'text-slate-400 group-hover:text-white'}`} />
                    <span>{item.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Grades division */}
        <div>
          <span className="px-3 text-[10px] font-extrabold text-slate-500 uppercase tracking-widest block mb-1.5">Phân loại khối lớp</span>
          <ul className="space-y-1">
            {gradeItems.map((item) => {
              const Icon = item.icon;
              const active = getIsActive(item.id);
              return (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                      active
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/10'
                        : 'hover:bg-slate-800/60 hover:text-white text-slate-400'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className={`h-4.5 w-4.5 ${active ? 'text-white' : 'text-slate-400'}`} />
                      <span>{item.name}</span>
                    </div>
                    <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full font-bold ${
                      active ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-400'
                    }`}>
                      K{item.grade}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Tools */}
        <div>
          <span className="px-3 text-[10px] font-extrabold text-slate-500 uppercase tracking-widest block mb-1.5">Công cụ sư phạm</span>
          <ul className="space-y-1">
            {isTeacherOrAdmin && (
              <li>
                <button
                  id="sidebar-item-upload"
                  onClick={() => onNavigate('upload-form')}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                    getIsActive('upload-form')
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/10'
                      : 'hover:bg-slate-800/60 hover:text-white text-slate-400'
                  }`}
                >
                  <UploadCloud className={`h-4.5 w-4.5 ${getIsActive('upload-form') ? 'text-white' : 'text-slate-400'}`} />
                  <span>Tải lên học liệu mới</span>
                </button>
              </li>
            )}
            {toolsItems.map((item) => {
              const Icon = item.icon;
              const active = getIsActive(item.id);
              return (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                      active
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/10'
                        : 'hover:bg-slate-800/60 hover:text-white text-slate-400'
                    }`}
                  >
                    <Icon className={`h-4.5 w-4.5 ${active ? 'text-white' : 'text-slate-400'}`} />
                    <span>{item.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* System Administration */}
        <div>
          <span className="px-3 text-[10px] font-extrabold text-slate-500 uppercase tracking-widest block mb-1.5">Hệ thống</span>
          <ul className="space-y-1">
            {systemItems.map((item) => {
              if (item.adminOnly && user.role !== UserRole.ADMIN) return null;
              const Icon = item.icon;
              const active = getIsActive(item.id);
              return (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                      active
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/10'
                        : 'hover:bg-slate-800/60 hover:text-white text-slate-400'
                    }`}
                  >
                    <Icon className={`h-4.5 w-4.5 ${active ? 'text-white' : 'text-slate-400'}`} />
                    <span>{item.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* User Card at the footer */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/20">
        <div className="flex items-center space-x-3 mb-3">
          <div className="h-9 w-9 rounded-xl bg-slate-800 overflow-hidden flex-shrink-0 border border-slate-700">
            {user.avatar ? (
              <img src={user.avatar} alt="" className="h-full w-full object-cover" />
            ) : (
              <div className="h-full w-full flex items-center justify-center font-bold text-white text-sm">
                {user.fullName.charAt(0)}
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-white truncate leading-tight">{user.fullName}</p>
            <p className="text-[10px] text-slate-400 font-semibold truncate leading-none mt-1">{user.email}</p>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center space-x-2 py-2 px-3 border border-slate-800 hover:bg-slate-800 rounded-xl text-xs font-bold text-red-400 transition-colors cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Đăng xuất hệ thống</span>
        </button>
      </div>
    </aside>
  );
}
