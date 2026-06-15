/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { History, ShieldAlert, BadgeCheck, Clock, User, FileText, Download, Trash, RefreshCw } from 'lucide-react';
import { ActivityLog } from '../types';

interface ActivityLogsViewProps {
  logs: ActivityLog[];
  onRefresh: () => void;
}

export default function ActivityLogsView({ logs, onRefresh }: ActivityLogsViewProps) {
  const getActionIcon = (action: string) => {
    const actLower = action.toLowerCase();
    if (actLower.includes('tải lên') || actLower.includes('thêm')) {
      return <BadgeCheck className="h-4 w-4 text-emerald-500 shrink-0" />;
    } else if (actLower.includes('tải xuống') || actLower.includes('download')) {
      return <Download className="h-4 w-4 text-blue-500 shrink-0" />;
    } else if (actLower.includes('xóa')) {
      return <Trash className="h-4 w-4 text-red-500 shrink-0" />;
    } else {
      return <Clock className="h-4 w-4 text-slate-400 shrink-0" />;
    }
  };

  const getFormatTime = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')} ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
    } catch {
      return dateStr;
    }
  };

  return (
    <div id="logs-view" className="space-y-6 select-none animate-fade-in">
      {/* Header section */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-5 mb-2">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center">
            <History className="h-5.5 w-5.5 text-blue-600 mr-2" />
            <span>NHẬT KÝ KIỂM ĐỊNH HOẠT ĐỘNG THƯ VIỆN</span>
          </h2>
          <p className="text-slate-550 text-xs">Giám sát các thao tác đồng bộ học cụ, tải lên của giáo viên và thống kê học tập thời gian thực.</p>
        </div>
        <button
          onClick={onRefresh}
          className="p-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-slate-600 transition-colors cursor-pointer"
          title="Tải lại nhật ký"
        >
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      {/* Logs Card list container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 bg-slate-50/50 border-b border-indigo-50/10 flex items-center justify-between text-xs font-bold text-slate-450 select-none">
          <span className="uppercase tracking-widest text-[10px]">Lịch sử hoạt động ({logs.length})</span>
          <span>Bảo mật: Mã hóa AES-256</span>
        </div>

        {logs.length === 0 ? (
          <div className="py-16 text-center text-slate-400 text-xs font-semibold">
            Không tìm thấy dấu chân hoạt động nào trong hệ thống.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {logs.map((log) => (
              <div key={log.id} className="p-4 flex items-start space-x-3.5 hover:bg-slate-50/30 transition-colors">
                <div className="mt-0.5">
                  {getActionIcon(log.action)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-800 tracking-wide leading-normal">
                    <span className="font-extrabold text-slate-900 mr-1.5">{log.userFullName}</span>
                    {log.action}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1 font-semibold flex items-center">
                    <User className="h-3 w-3 mr-1 text-slate-300" />
                    <span>{log.userEmail}</span>
                  </p>
                </div>
                <div className="text-[10px] font-mono font-bold text-slate-400 select-none bg-slate-50 px-2 py-0.5 rounded shrink-0">
                  {getFormatTime(log.createdAt)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Warning block */}
      <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4 flex items-start space-x-2.5">
        <ShieldAlert className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
        <div className="space-y-0.8">
          <span className="text-xs font-extrabold text-amber-800">Cảnh báo An toàn dữ liệu</span>
          <p className="text-[11px] text-amber-700 leading-relaxed font-semibold">
            Chỉ Quản trị viên của Khoa Công nghệ hoặc Admin hệ thống mới được cấp quyền truy cập đầy đủ trang này để kiểm tra audit. Học sinh hoàn toàn bị ẩn chặn phân vùng nhật ký của giáo viên phổ thông.
          </p>
        </div>
      </div>
    </div>
  );
}
