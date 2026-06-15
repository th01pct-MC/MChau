/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import {
  BarChart3,
  Download,
  FileSpreadsheet,
  FileText,
  TrendingUp,
  Eye,
  Layers,
  HardDrive,
  Award,
  Sparkles,
  RefreshCw,
  Clock
} from 'lucide-react';
import { Resource, ResourceTypeKey } from '../types';
import { GRADES, RESOURCE_TYPES } from '../curriculum';

interface StatisticsViewProps {
  resources: Resource[];
  onRefresh: () => void;
}

export default function StatisticsView({ resources, onRefresh }: StatisticsViewProps) {
  // 1. Calculations
  const totalResources = resources.length;
  const totalViews = resources.reduce((acc, curr) => acc + curr.viewCount, 0);
  const totalDownloads = resources.reduce((acc, curr) => acc + curr.downloadCount, 0);
  
  // Aggregate mock file storage size occupied
  const totalStorageSize = resources.reduce((acc, curr) => acc + curr.fileSize, 0);
  const formatStorageSize = (bytes: number) => {
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1)} MB`;
  };

  // Grade stats
  const grade10Count = resources.filter(r => r.gradeId === '10').length;
  const grade11Count = resources.filter(r => r.gradeId === '11').length;
  const grade12Count = resources.filter(r => r.gradeId === '12').length;

  const dataByGrade = [
    { name: 'Tin học Lớp 10', 'Số lượng học liệu': grade10Count, color: '#3b82f6' },
    { name: 'Tin học Lớp 11', 'Số lượng học liệu': grade11Count, color: '#10b981' },
    { name: 'Tin học Lớp 12', 'Số lượng học liệu': grade12Count, color: '#8b5cf6' }
  ];

  // Resource type stats
  const countByType = (key: ResourceTypeKey) => {
    return resources.filter(r => r.resourceTypeKey === key).length;
  };

  const getTypeName = (key: ResourceTypeKey) => {
    switch (key) {
      case ResourceTypeKey.POWERPOINT: return 'Slide PPT';
      case ResourceTypeKey.WORKSHEET: return 'Phiếu học tập';
      case ResourceTypeKey.TEST: return 'Đề kiểm tra';
      case ResourceTypeKey.VIDEO: return 'Video bài dạy';
      case ResourceTypeKey.IMAGE: return 'Hình ảnh';
      case ResourceTypeKey.PRACTICE: return 'File thực hành';
      case ResourceTypeKey.MINDMAP: return 'Sơ đồ tư duy';
    }
  };

  const COLORS = ['#ef4444', '#3b82f6', '#f59e0b', '#8b5cf6', '#10b981', '#06b6d4', '#ec4899'];

  const dataTypeShare = [
    { name: 'PPT Bài giảng', value: countByType(ResourceTypeKey.POWERPOINT) },
    { name: 'Phiếu học tập', value: countByType(ResourceTypeKey.WORKSHEET) },
    { name: 'Đề kiểm tra', value: countByType(ResourceTypeKey.TEST) },
    { name: 'Video bổ trợ', value: countByType(ResourceTypeKey.VIDEO) },
    { name: 'Ảnh minh họa', value: countByType(ResourceTypeKey.IMAGE) },
    { name: 'File thực hành', value: countByType(ResourceTypeKey.PRACTICE) },
    { name: 'Sơ đồ tư duy', value: countByType(ResourceTypeKey.MINDMAP) }
  ].filter(item => item.value > 0);

  // 2. EXPORT FUNCTIONS
  // Excel CSV exporter
  const handleExportExcel = () => {
    try {
      // Build Excel lines
      let csvContent = '\uFEFF'; // BOM helper for Vietnamese text in Excel
      csvContent += 'MÃ TÀI LIỆU,TIÊU ĐỀ,LOẠI HỌC LIỆU,KHỐI LỚP,TÊN FILE,DUNG LƯỢNG (MB),NGƯỜI ĐĂNG,NGÀY TẠO,LƯỢT XEM,LƯỢT TẢI\n';
      
      resources.forEach(r => {
        const sizeMb = (r.fileSize / (1024 * 1024)).toFixed(2);
        const cleanTitle = r.title.replace(/,/g, ' - ');
        const cleanName = r.fileName.replace(/,/g, ' - ');
        csvContent += `${r.id},"${cleanTitle}",${getTypeName(r.resourceTypeKey)},Lớp ${r.gradeId},"${cleanName}",${sizeMb},${r.uploadedBy},${r.createdAt.split('T')[0]},${r.viewCount},${r.downloadCount}\n`;
      });

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `BaoCao_ThucTrang_HocLieuTinHoc_${new Date().getFullYear()}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (e) {
      alert('Đã xảy ra lỗi khi tạo bảng báo cáo.');
    }
  };

  // PDF system prints compiled wrapper
  const handleExportPdf = () => {
    window.print();
  };

  return (
    <div id="statistics-workspace" className="space-y-6 select-none print:bg-white print:p-0">
      
      {/* Header with quick export buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5 mb-2 print:hidden">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center">
            <BarChart3 className="h-5.5 w-5.5 text-blue-600 mr-2" />
            <span>THỐNG KÊ & PHÁT TRIỂN HỌC LIỆU SỐ</span>
          </h2>
          <p className="text-slate-550 text-xs">Phân tích tần suất tương tác học cụ, phân lớp chủ đề và dung lượng lưu trữ thực tế.</p>
        </div>
        
        {/* Actions panel */}
        <div className="flex items-center space-x-2 shrink-0">
          <button
            onClick={onRefresh}
            className="p-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-slate-600 transition-colors cursor-pointer"
            title="Đồng bộ dữ liệu"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
          
          <button
            id="btn-export-excel"
            onClick={handleExportExcel}
            className="inline-flex items-center space-x-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-250 text-emerald-850 text-xs font-bold px-4 py-2.5 rounded-xl transition-all cursor-pointer"
          >
            <FileSpreadsheet className="h-4 w-4" />
            <span>Xuất Excel (.CSV)</span>
          </button>

          <button
            onClick={handleExportPdf}
            className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md cursor-pointer"
          >
            <FileText className="h-4 w-4" />
            <span>In Báo Cáo PDF</span>
          </button>
        </div>
      </div>

      {/* Printable Topper */}
      <div className="hidden print:block text-center border-b-2 border-slate-900 pb-6 mb-6">
        <h1 className="text-xl font-extrabold uppercase text-slate-900">SỞ GIÁO DỤC VÀ ĐÀO TẠO THÀNH PHỐ HÀ NỘI</h1>
        <h2 className="text-lg font-black uppercase text-slate-800 mt-1">TRƯỜNG THPT PHAN CHÂU TRINH</h2>
        <div className="h-0.5 w-40 bg-slate-400 mx-auto mt-2"></div>
        <h3 className="text-base font-extrabold text-slate-900 mt-6 uppercase tracking-wider">
          BÁO CÁO THỰC TRẠNG PHÁT TRIỂN KHO TÀI LIỆU SỐ TIN HỌC THPT
        </h3>
        <p className="text-xs text-slate-500 font-medium font-mono mt-2">
          Ngày kết xuất báo cáo: {new Date().toLocaleDateString('vi-VN')} | Đã kiểm định hệ thống
        </p>
      </div>

      {/* KPI Gird statistics indicators */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-sm flex items-center space-x-4">
          <div className="p-3.5 bg-blue-50 text-blue-600 rounded-2xl">
            <Layers className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest leading-none">Tổng dung lượng</p>
            <h3 className="text-2xl font-black font-mono mt-1 text-slate-900">{totalResources}</h3>
            <span className="text-[10px] text-slate-500 font-bold block mt-0.5">Tệp học liệu bọc giáo án</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-sm flex items-center space-x-4">
          <div className="p-3.5 bg-emerald-50 text-emerald-600 rounded-2xl">
            <Download className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest leading-none">Tổng lượt tải về</p>
            <h3 className="text-2xl font-black font-mono mt-1 text-slate-900">{totalDownloads}</h3>
            <span className="text-[10px] text-emerald-600 font-bold block mt-0.5">Kết nối thiết bị học sinh</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-sm flex items-center space-x-4">
          <div className="p-3.5 bg-purple-50 text-purple-600 rounded-2xl">
            <Eye className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest leading-none">Tần suất xem file</p>
            <h3 className="text-2xl font-black font-mono mt-1 text-slate-900">{totalViews}</h3>
            <span className="text-[10px] text-slate-500 font-bold block mt-0.5">Lượt tham vấn bài giảng</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-sm flex items-center space-x-4">
          <div className="p-3.5 bg-teal-50 text-teal-600 rounded-2xl">
            <HardDrive className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest leading-none">Lưu trữ đám mây</p>
            <h3 className="text-2xl font-black font-mono mt-1 text-slate-900">{formatStorageSize(totalStorageSize)}</h3>
            <span className="text-[10px] text-slate-500 font-bold block mt-0.5">Bọc ổ đĩa giáo án</span>
          </div>
        </div>
      </div>

      {/* Double Column Graph Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Column: Grade Bar Chart */}
        <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-sm flex flex-col justify-between">
          <div className="mb-4">
            <h3 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Học liệu phân bổ theo Khối đào tạo</h3>
            <p className="text-slate-400 text-[10px] mt-0.5 font-semibold">Tỷ trọng lưu trữ chia theo giáo án Khối 10, Khối 11, và Khối 12.</p>
          </div>
          
          <div className="h-64 mt-4 w-full text-xs font-bold font-mono">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataByGrade} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip cursor={{ fill: '#f1f5f9' }} />
                <Bar dataKey="Số lượng học liệu" fill="#3b82f6" radius={[8, 8, 0, 0]}>
                  {dataByGrade.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Column: Share Pie Chart */}
        <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-sm flex flex-col justify-between">
          <div className="mb-4">
            <h3 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Thực trạng cấu trúc tài liệu lưu giữ</h3>
            <p className="text-slate-400 text-[10px] mt-0.5 font-semibold">Cơ cấu tỷ lệ các loại học cụ dạy học lưu trữ trên máy chủ.</p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-around gap-6 py-2">
            {dataTypeShare.length === 0 ? (
              <div className="text-slate-400 text-xs text-center py-12">Không đủ dữ liệu loại học liệu.</div>
            ) : (
              <>
                {/* Responsive Pie Chart Container */}
                <div className="h-44 w-44 shrink-0 relative select-none">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={dataTypeShare}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={75}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {dataTypeShare.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  {/* Absolute display layout center */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none">
                    <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wide leading-none">Phổ học</span>
                    <span className="text-lg font-black text-slate-800 font-mono leading-none mt-1">{totalResources}</span>
                  </div>
                </div>

                {/* Pie Legends list */}
                <div className="space-y-1.5 flex-1 max-w-[200px]">
                  {dataTypeShare.map((item, index) => (
                    <div key={item.name} className="flex items-center justify-between text-xs font-bold leading-none select-none">
                      <div className="flex items-center space-x-1.5 text-slate-650">
                        <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                        <span className="truncate max-w-[120px]">{item.name}</span>
                      </div>
                      <span className="font-mono text-slate-500 text-[11px] shrink-0 font-extrabold">{item.value} tệp</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Table breakdown lists of files below for reports */}
      <div className="bg-white p-5 border border-slate-150 rounded-2xl shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
          <h3 className="text-sm font-bold text-slate-805 uppercase tracking-widest flex items-center">
            <Award className="h-4.5 w-4.5 text-blue-605 mr-1" />
            <span>Kiểm định & Bảng kê tài nguyên chính quy ({resources.length})</span>
          </h3>
          <span className="text-[10px] font-bold text-slate-400 font-mono">Bảng chi tiết</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse select-text">
            <thead>
              <tr className="border-b border-slate-150 text-slate-400 font-bold select-none text-[10px] uppercase font-mono tracking-wider bg-slate-50/50">
                <th className="py-2.5 px-3">Mã tệp</th>
                <th className="py-2.5 px-3">Tên tài liệu ôn luyện</th>
                <th className="py-2.5 px-3">Định vị khối bài</th>
                <th className="py-2.5 px-3">Loại học cụ</th>
                <th className="py-2.5 px-3">Lượt xem</th>
                <th className="py-2.5 px-3">Lượt tải</th>
                <th className="py-2.5 px-3">Người biên soạn</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {resources.map((item) => (
                <tr key={item.id} className="hover:bg-slate-55/40 text-slate-700">
                  <td className="py-3 px-3 font-mono font-bold text-slate-405 text-[10px]">#{item.id}</td>
                  <td className="py-3 px-3 text-slate-900 font-bold truncate max-w-xs">{item.title}</td>
                  <td className="py-3 px-3 text-slate-500 font-semibold">Tin học {item.gradeId}</td>
                  <td className="py-3 px-3 text-slate-505 font-bold">{getTypeName(item.resourceTypeKey)}</td>
                  <td className="py-3 px-3 font-mono font-bold">{item.viewCount}</td>
                  <td className="py-3 px-3 font-mono font-bold text-blue-600">{item.downloadCount}</td>
                  <td className="py-3 px-3 font-bold text-slate-650">{item.uploadedBy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
