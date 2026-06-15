/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  FolderHeart,
  FolderPlus,
  Plus,
  ChevronRight,
  BookMarked,
  Trash2,
  Calendar,
  Layers,
  FileText,
  User,
  Sparkles,
  Search,
  Check
} from 'lucide-react';
import { Collection, Resource, User as UserType, UserRole } from '../types';

interface CollectionsViewProps {
  collections: Collection[];
  resources: Resource[];
  user: UserType;
  onRefresh: () => void;
  onViewResource: (res: Resource) => void;
}

export default function CollectionsView({ collections, resources, user, onRefresh, onViewResource }: CollectionsViewProps) {
  const isTeacherOrAdmin = user.role === UserRole.ADMIN || user.role === UserRole.TEACHER;

  // New collection form state
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [errorMessage, setErrorMessage] = useState('');

  // Selected collection drawer details
  const [activeColId, setActiveColId] = useState<string | null>(
    collections.length > 0 ? collections[0].id : null
  );

  const activeCollection = collections.find(c => c.id === activeColId);

  const toggleSelectResourceInForm = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(item => item !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleCreateCollection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMessage('Vui lòng điền tên bộ sưu tập!');
      return;
    }
    if (selectedIds.length === 0) {
      setErrorMessage('Vui lòng chọn ít nhất 1 học liệu để đưa vào bộ sưu tập!');
      return;
    }

    try {
      const response = await fetch('/api/collections', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: name.trim(),
          description: description.trim(),
          createdBy: user.fullName,
          createdByEmail: user.email,
          resourceIds: selectedIds
        })
      });

      if (response.ok) {
        // Reset form
        setName('');
        setDescription('');
        setSelectedIds([]);
        setShowAddForm(false);
        setErrorMessage('');
        onRefresh();
      } else {
        const data = await response.json();
        setErrorMessage(data.error || 'Đã có lỗi xảy ra.');
      }
    } catch (e) {
      setErrorMessage('Không kết nối được máy chủ biên tập.');
    }
  };

  const handleDeleteCollection = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm('Bạn có thực sự muốn xóa bộ sưu tập dạy học này không? (Các file học liệu con của nó vẫn được lưu giữ an toàn).')) return;
    try {
      const response = await fetch(`/api/collections/${id}`, {
        method: 'DELETE',
        headers: {
          'x-user-email': user.email,
          'x-user-name': user.fullName
        }
      });
      if (response.ok) {
        if (activeColId === id) {
          setActiveColId(null);
        }
        onRefresh();
      }
    } catch (err) {}
  };

  return (
    <div id="collections-workspace" className="space-y-6 select-none">
      
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5 mb-2">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center">
            <FolderHeart className="h-5.5 w-5.5 text-blue-600 mr-2" />
            <span>BỘ SƯU TẬP HỌC LIỆU DẠY HỌC</span>
          </h2>
          <p className="text-slate-555 text-xs">Gom nhóm đề kiểm tra, bài học bổ trợ hoặc phiếu trắc nghiệm thành từng cụm giáo trình sư phạm.</p>
        </div>

        {isTeacherOrAdmin && (
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all cursor-pointer"
          >
            <FolderPlus className="h-4 w-4" />
            <span>Tạo bộ sưu tập mới</span>
          </button>
        )}
      </div>

      {/* Main Grid panels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Collection Selectors (Col 5) */}
        <div className="lg:col-span-4 space-y-4">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block mb-1">Danh mục bộ sưu tập ({collections.length})</span>

          {collections.length === 0 ? (
            <div className="bg-white p-8 rounded-2xl border border-slate-150 text-center text-slate-500 text-xs">
              Chưa có bộ sưu tập dạy học nào được tạo.
            </div>
          ) : (
            <div className="space-y-3">
              {collections.map((col) => {
                const active = activeColId === col.id;
                return (
                  <div
                    key={col.id}
                    onClick={() => {
                      setActiveColId(col.id);
                      setShowAddForm(false);
                    }}
                    className={`p-4 rounded-2xl border transition-all md:cursor-pointer flex items-start justify-between group ${
                      active
                        ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/10'
                        : 'bg-white border-slate-150 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="space-y-1.5 min-w-0 flex-1 mr-3">
                      <h4 className="text-xs font-extrabold truncate">{col.name}</h4>
                      <p className={`text-[10px] line-clamp-2 leading-relaxed ${active ? 'text-blue-100' : 'text-slate-500'}`}>
                        {col.description || 'Không có ghi chú tóm tắt.'}
                      </p>
                      <div className="flex items-center space-x-2.5 text-[9px] font-bold font-sans">
                        <span className={`px-1.5 py-0.2 rounded font-mono ${active ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-500'}`}>
                          {col.resourceIds.length} tệp con
                        </span>
                        <span className={active ? 'text-blue-200' : 'text-slate-400'}>
                           {col.createdBy}
                        </span>
                      </div>
                    </div>

                    {/* Delete button option */}
                    {(user.role === UserRole.ADMIN || col.createdByEmail === user.email) && (
                      <button
                        onClick={(e) => handleDeleteCollection(col.id, e)}
                        className={`p-1.5 rounded-lg transition-colors shrink-0 ${
                          active
                            ? 'text-blue-300 hover:text-white hover:bg-blue-700'
                            : 'text-slate-400 hover:text-red-600 hover:bg-red-50'
                        }`}
                        title="Xóa bộ sưu tập"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Detail collection browser OR Add collection form (Col 8) */}
        <div className="lg:col-span-8">
          {showAddForm ? (
            /* Creation Drawer form */
            <form onSubmit={handleCreateCollection} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4 animate-slide-up">
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block pb-2 border-b border-slate-50">TÀI LIỆU BIÊN TẬP BỘ SƯU TẬP</span>

              {errorMessage && (
                <div className="p-3 bg-red-50 border border-red-150 rounded-xl text-red-800 text-xs font-bold leading-normal">
                  {errorMessage}
                </div>
              )}

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700">Tên bộ sưu tập dạy học</label>
                  <input
                    type="text"
                    required
                    placeholder="Ví dụ: Tài liệu chuẩn bị học kỳ II môn Tin học 11"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs placeholder-slate-400 text-slate-900 bg-slate-50 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-700">Ghi chú tóm tắt bổ trợ</label>
                  <textarea
                    rows={2}
                    placeholder="Viết mục tiêu sử dụng, lịch trình sử dụng tài liệu học kỳ..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs placeholder-slate-400 text-slate-900 bg-slate-50 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-700 pb-1.5">Chọn tài liệu đưa vào binder (Đánh dấu tích)</label>
                  <div className="border border-slate-150 rounded-2xl bg-slate-55/40 p-2 max-h-56 overflow-y-auto space-y-1.5 scrollbar-thin">
                    {resources.map((res) => {
                      const selected = selectedIds.includes(res.id);
                      return (
                        <div
                          key={res.id}
                          onClick={() => toggleSelectResourceInForm(res.id)}
                          className={`p-2 rounded-xl border flex items-center justify-between text-xs font-bold md:cursor-pointer transition-colors ${
                            selected
                              ? 'bg-blue-50/75 border-blue-200 text-blue-900'
                              : 'bg-white border-slate-150 hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          <div className="flex items-center min-w-0 mr-3">
                            <span className="px-1.5 py-0.5 bg-slate-100 rounded text-[9px] font-mono text-slate-500 mr-2 shrink-0">Lớp {res.gradeId}</span>
                            <span className="truncate">{res.title}</span>
                          </div>
                          
                          <div className={`h-5 w-5 rounded-md border flex items-center justify-center shrink-0 ${
                            selected ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 bg-white'
                          }`}>
                            {selected && <Check className="h-3 w-3" />}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="py-2 px-4 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  className="py-2 px-5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-colors shadow-md shadow-blue-500/10 cursor-pointer"
                >
                  Khởi tạo và Lưu trữ
                </button>
              </div>
            </form>
          ) : activeCollection ? (
            /* Active Collection detailed items lists */
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-5 animate-fade-in">
              <div className="pb-4 border-b border-slate-100 space-y-1">
                <div className="flex items-center space-x-2 bg-blue-50 text-blue-800 px-2.5 py-0.8 rounded-full text-[10px] font-bold inline-flex mb-1 border border-blue-100 select-none">
                  <Sparkles className="h-3 w-3" />
                  <span>Bộ sưu tập học tập</span>
                </div>
                <h3 className="text-base font-extrabold text-slate-900">{activeCollection.name}</h3>
                <p className="text-slate-550 text-xs leading-relaxed font-semibold">
                  {activeCollection.description || 'Chưa cập nhật mô tả chi tiết cho binder này.'}
                </p>
                <div className="pt-2 flex items-center space-x-4 text-[10px] text-slate-500 font-bold font-sans">
                  <span className="flex items-center">
                    <User className="h-3.5 w-3.5 mr-1" />
                    <span>Biên soạn: {activeCollection.createdBy}</span>
                  </span>
                  <span className="flex items-center">
                    <Calendar className="h-3.5 w-3.5 mr-1" />
                    <span>Lập ngày: {new Date(activeCollection.createdAt).toLocaleDateString('vi-VN')}</span>
                  </span>
                </div>
              </div>

              {/* Loop resources inside collection */}
              <div>
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block mb-3">Tài liệu bao hàm ({activeCollection.resourceIds.length})</span>
                
                <div className="space-y-3">
                  {resources
                    .filter(res => activeCollection.resourceIds.includes(res.id))
                    .map((resource) => (
                      <div
                        key={resource.id}
                        onClick={() => onViewResource(resource)}
                        className="p-3.5 border border-slate-150 rounded-2xl hover:border-blue-300 hover:bg-slate-50/30 transition-all md:cursor-pointer flex items-center justify-between group bg-slate-50/10"
                      >
                        <div className="flex items-center min-w-0 mr-4">
                          <div className="h-10 w-10 bg-blue-50 hover:bg-blue-100 rounded-xl text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                            <FileText className="h-5 w-5" />
                          </div>
                          
                          <div className="ml-3 min-w-0">
                            <h4 className="text-xs font-extrabold text-slate-800 group-hover:text-blue-600 truncate leading-snug">
                              {resource.title}
                            </h4>
                            <div className="flex items-center space-x-2 text-[10px] text-slate-500 mt-1 font-semibold leading-none">
                              <span className="px-1.5 py-0.2 bg-slate-100 text-slate-650 rounded">Khối {resource.gradeId}</span>
                              <span>•</span>
                              <span>Tác giả: {resource.uploadedBy}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2 shrink-0">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mr-2">{resource.resourceTypeKey}</span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onViewResource(resource);
                            }}
                            className="p-1 px-2.5 bg-blue-55 text-blue-600 text-[10px] font-extrabold uppercase rounded-lg border border-blue-100 hover:bg-blue-100 transition-colors cursor-pointer"
                          >
                            Chi tiết
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-dashed border-slate-200 rounded-3xl p-16 text-center text-slate-400 text-sm flex flex-col items-center justify-center h-full">
              <FolderHeart className="h-12 w-12 text-slate-300 mb-2" />
              <span>Vui lòng chọn một bộ sưu tập ở cột trái để duyệt tìm tập tin!</span>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
