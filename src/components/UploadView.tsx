/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useRef } from 'react';
import {
  UploadCloud,
  FileText,
  CheckCircle,
  AlertCircle,
  Plus,
  X,
  Compass,
  ArrowLeft,
  ChevronRight,
  Info,
  ShieldCheck
} from 'lucide-react';
import { User, ResourceTypeKey, VisibilityType } from '../types';
import { GRADES, TOPICS, LESSONS, RESOURCE_TYPES } from '../curriculum';

interface UploadViewProps {
  user: User;
  onUploadSuccess: () => void;
  onCancel: () => void;
}

export default function UploadView({ user, onUploadSuccess, onCancel }: UploadViewProps) {
  // Form values state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [gradeId, setGradeId] = useState('10');
  const [topicId, setTopicId] = useState('');
  const [lessonId, setLessonId] = useState('');
  const [resourceTypeKey, setResourceTypeKey] = useState<ResourceTypeKey>(ResourceTypeKey.POWERPOINT);
  const [schoolYear, setSchoolYear] = useState('2025-2026');
  const [visibility, setVisibility] = useState<VisibilityType>(VisibilityType.PUBLIC);
  
  // Tags array
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);

  // File states
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto-filter collections of Topics and Lessons on form change
  const filteredTopics = useMemo(() => {
    const list = TOPICS.filter(t => t.gradeId === gradeId);
    // Auto-select first topic of list when grade changes
    if (list.length > 0 && !list.some(t => t.id === topicId)) {
      setTopicId(list[0].id);
    }
    return list;
  }, [gradeId, topicId]);

  const filteredLessons = useMemo(() => {
    const activeTopic = topicId || (filteredTopics.length > 0 ? filteredTopics[0].id : '');
    if (!activeTopic) return [];
    
    const list = LESSONS.filter(l => l.topicId === activeTopic);
    // Auto-select first lesson of list when topic changes
    if (list.length > 0 && !list.some(l => l.id === lessonId)) {
      setLessonId(list[0].id);
    }
    return list;
  }, [topicId, filteredTopics, lessonId]);

  // Tags adder helpers
  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const clean = tagInput.trim().replace(/,/g, '');
      if (clean && !tags.includes(clean)) {
        setTags([...tags, clean]);
        setTagInput('');
      }
    }
  };

  const handleRemoveTag = (indexToRemove: number) => {
    setTags(tags.filter((_, idx) => idx !== indexToRemove));
  };

  // Drag and Drop files handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(true);
  };

  const handleDragLeave = () => {
    setDragging(false);
  };

  const validateAndSetFile = (selectedFile: File) => {
    setErrorMessage('');
    const forbiddenExts = /\.(exe|bat|cmd|sh|msi|vbs|com)$/i;
    if (forbiddenExts.test(selectedFile.name)) {
      setErrorMessage('Định dạng tệp tin này không được phép tải lên hệ thống để bảo đảm an toàn bảo mật Máy chủ!');
      setFile(null);
      return;
    }
    if (selectedFile.size > 50 * 1024 * 1024) { // 50MB
      setErrorMessage('Tệp quá lớn! Dung lượng học liệu tải lên hệ thống được giới hạn tối đa 50MB.');
      setFile(null);
      return;
    }
    setFile(selectedFile);
    // Auto populate title with file name without suffix if empty
    if (!title) {
      const cleanName = selectedFile.name.replace(/\.[^/.]+$/, "");
      setTitle(cleanName);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  // Simulated progress upload with timer interval
  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setErrorMessage('Vui lòng chọn hoặc kéo thả tệp tin học liệu muốn lưu trữ!');
      return;
    }
    if (!title.trim()) {
      setErrorMessage('Vui lòng nhập Tiêu đề học liệu!');
      return;
    }

    setStatus('uploading');
    setProgress(15);

    // Build Form Payload
    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', title);
    formData.append('description', description);
    formData.append('gradeId', gradeId);
    formData.append('topicId', topicId || (filteredTopics[0]?.id || ''));
    formData.append('lessonId', lessonId || (filteredLessons[0]?.id || ''));
    formData.append('resourceTypeKey', resourceTypeKey);
    formData.append('schoolYear', schoolYear);
    formData.append('visibility', visibility);
    formData.append('uploadedBy', user.fullName);
    formData.append('uploadedByEmail', user.email);
    formData.append('tags', JSON.stringify(tags.length > 0 ? tags : [getGradeTag(gradeId)]));

    // Upload simulation steps
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 85) {
          clearInterval(interval);
          return 85;
        }
        return p + 15;
      });
    }, 150);

    try {
      const response = await fetch('/api/resources/upload', {
        method: 'POST',
        body: formData
      });
      clearInterval(interval);

      if (response.ok) {
        setProgress(100);
        setStatus('success');
        setTimeout(() => {
          onUploadSuccess();
        }, 1500);
      } else {
        const errData = await response.json();
        setErrorMessage(errData.error || 'Đã xảy ra lỗi không xác định.');
        setStatus('error');
      }
    } catch (err) {
      clearInterval(interval);
      setErrorMessage('Lỗi kết nối mạng hoặc dung lượng file vượt quá ngưỡng đón nhận của máy chủ.');
      setStatus('error');
    }
  };

  const getGradeTag = (gid: string) => {
    return gid === '10' ? 'Tin học 10' : (gid === '11' ? 'Tin học 11' : 'Tin học 12');
  };

  return (
    <div id="upload-form-stage" className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 max-w-4xl mx-auto scrollbar-thin select-none">
      {/* Visual top banner */}
      <div className="flex items-center space-x-3 pb-5 mb-6 border-b border-slate-100">
        <button
          onClick={onCancel}
          className="p-2 hover:bg-slate-100 rounded-xl text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h2 className="text-xl font-bold text-slate-900">SỐ HÓA & ĐĂNG TẢI TÀI LIỆU học LỚP</h2>
          <p className="text-slate-500 text-xs">Mã hóa bài dạy, lưu trữ tài nguyên bám sát phân phối chương trình GDPT môn Tin học.</p>
        </div>
      </div>

      {status === 'success' ? (
        <div className="py-12 flex flex-col items-center justify-center text-center animate-fade-in">
          <div className="h-16 w-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mb-4 border border-emerald-250 border-dashed">
            <CheckCircle className="h-10 w-10 animate-bounce" />
          </div>
          <h3 className="text-lg font-extrabold text-slate-800">Tải lên học liệu thành công!</h3>
          <p className="text-slate-500 text-xs mt-1.5 max-w-sm mx-auto leading-relaxed">
            Học liệu <span className="text-blue-600 font-bold">"{title}"</span> đã được biên mục, ghi nhật ký hoạt động giáo trình và lưu trữ an toàn trên đám mây giáo vụ.
          </p>
          <span className="text-[10px] text-slate-400 font-bold block mt-6">Đang tự động chuyển hướng về kho tài liệu...</span>
        </div>
      ) : (
        <form onSubmit={submitForm} className="space-y-6">
          {errorMessage && (
            <div className="rounded-xl bg-red-50 p-4 border border-red-150 text-red-800 flex items-start space-x-2.5 animate-shake">
              <AlertCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
              <p className="text-xs font-bold">{errorMessage}</p>
            </div>
          )}

          {/* Double Grid panels */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* LEFT FRAME: Drag and Drop + description (Col 5) */}
            <div className="md:col-span-5 space-y-4">
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block mb-1">Tập tin đính kèm</span>
              
              {/* Drop Target */}
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-3xl p-6 text-center transition-all cursor-pointer flex flex-col items-center justify-center min-h-[220px] ${
                  dragging
                    ? 'border-blue-500 bg-blue-50/50 scale-95 shadow-inner'
                    : file
                    ? 'border-emerald-300 bg-emerald-50/10'
                    : 'border-slate-250 hover:border-blue-400 bg-slate-50 hover:bg-white'
                }`}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileSelect}
                  className="hidden"
                />

                {file ? (
                  <div className="space-y-2 text-center animate-fade-in select-none">
                    <div className="mx-auto h-12 w-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center border border-emerald-200">
                      <FileText className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800 truncate max-w-[200px]">{file.name}</p>
                      <p className="text-[10px] text-slate-500 font-mono font-medium mt-1 uppercase">
                        {(file.size / 1024 / 1024).toFixed(2)} MB • {file.name.split('.').pop()}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFile(null);
                      }}
                      className="px-2 py-1 bg-red-105 hover:bg-red-200 text-red-600 font-bold border border-red-150 rounded text-[9px] uppercase tracking-wide cursor-pointer"
                    >
                      Hủy và Đổi tệp
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="mx-auto h-12 w-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                      <UploadCloud className="h-7 w-7 animate-pulse" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">Chọn tệp tin bài giảng tải lên</p>
                      <p className="text-[10px] text-slate-500 max-w-[180px] mx-auto mt-1 leading-normal font-semibold">
                        Kéo thả file pptx, pdf, docx, xlsx, rar/zip, mp4 vào đây
                      </p>
                    </div>
                    <span className="inline-block text-[10px] text-slate-400 font-mono font-bold mt-2">Dung lượng tối đa: 50MB</span>
                  </div>
                )}
              </div>

              {/* Informative tips box */}
              <div className="bg-slate-50 p-4 border border-slate-150 rounded-2xl flex items-start space-x-2.5">
                <Info className="h-4.5 w-4.5 text-blue-500 mt-0.5 shrink-0" />
                <div className="space-y-1">
                  <span className="text-[11px] font-extrabold text-slate-800 block">Quy tắc bảo mật hệ thống</span>
                  <p className="text-[10px] text-slate-500 leading-relaxed font-semibold">
                    Không tải lên tài liệu chứa virus, các file executable (.exe, .bat). Hệ thống tự động mã hóa liên kết tải xuống dành cho học sinh.
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT FRAME: Fields selection (Col 7) */}
            <div className="md:col-span-7 space-y-4">
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block mb-1">Nội dung biên mục học liệu</span>
              
              {/* Row 1: Title */}
              <div>
                <label className="block text-xs font-extrabold text-slate-700">Tiêu đề học liệu</label>
                <input
                  type="text"
                  required
                  placeholder="Ví dụ: Slide Tin học 10 Bài 1_Thuyết trình mẫu"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-1 block w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs placeholder-slate-400 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50"
                />
              </div>

              {/* Row 2: Selected Categories nested */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700">Khối lớp phân học</label>
                  <select
                    value={gradeId}
                    onChange={(e) => setGradeId(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-805 bg-slate-50 font-bold focus:outline-none"
                  >
                    {GRADES.map(g => (
                      <option key={g.id} value={g.id}>{g.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-700">Loại học liệu</label>
                  <select
                    value={resourceTypeKey}
                    onChange={(e) => setResourceTypeKey(e.target.value as ResourceTypeKey)}
                    className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-805 bg-slate-50 font-bold focus:outline-none"
                  >
                    {[
                      { key: ResourceTypeKey.POWERPOINT, name: 'Bài giảng PowerPoint' },
                      { key: ResourceTypeKey.WORKSHEET, name: 'Phiếu học tập' },
                      { key: ResourceTypeKey.TEST, name: 'Đề kiểm tra' },
                      { key: ResourceTypeKey.VIDEO, name: 'Video hướng dẫn' },
                      { key: ResourceTypeKey.IMAGE, name: 'Hình ảnh minh họa' },
                      { key: ResourceTypeKey.PRACTICE, name: 'File thực hành' },
                      { key: ResourceTypeKey.MINDMAP, name: 'Sơ đồ tư duy' }
                    ].map(type => (
                      <option key={type.key} value={type.key}>{type.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Topic Select nested strictly */}
              <div>
                <label className="block text-xs font-extrabold text-slate-700">Thuộc Chủ đề bài dạy</label>
                <select
                  value={topicId}
                  onChange={(e) => setTopicId(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-805 bg-slate-50 font-semibold focus:outline-none"
                >
                  <option value="">-- Chọn chủ đề thuộc khối --</option>
                  {filteredTopics.map(t => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
              </div>

              {/* Lesson Select nested strictly */}
              <div>
                <label className="block text-xs font-extrabold text-slate-700 font-sans">Bài học chi tiết</label>
                <select
                  value={lessonId}
                  onChange={(e) => setLessonId(e.target.value)}
                  disabled={!topicId}
                  className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-805 bg-slate-50 font-medium focus:outline-none disabled:opacity-50"
                >
                  <option value="">-- Chọn bài học cụ thể --</option>
                  {filteredLessons.map(l => (
                    <option key={l.id} value={l.id}>{l.name}</option>
                  ))}
                </select>
              </div>

              {/* Row 4: School Year & Visibility permissions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700">Khung niên khóa dạy</label>
                  <input
                    type="text"
                    value={schoolYear}
                    onChange={(e) => setSchoolYear(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 bg-slate-50 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-700">Quyền truy cập tài liệu</label>
                  <select
                    value={visibility}
                    onChange={(e) => setVisibility(e.target.value as VisibilityType)}
                    className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-805 bg-slate-50 font-bold focus:outline-none"
                  >
                    <option value={VisibilityType.PUBLIC}>Công khai ngoài trường</option>
                    <option value={VisibilityType.STUDENT_DOWN}>Học sinh được tảivề</option>
                    <option value={VisibilityType.STUDENT_VIEW}>Học sinh chỉ được xem</option>
                    <option value={VisibilityType.PRIVATE}>Riêng tư (Chỉ GV xem)</option>
                  </select>
                </div>
              </div>

              {/* Row 5: Summary description */}
              <div>
                <label className="block text-xs font-extrabold text-slate-700">Tóm tắt mô tả nội dung học liệu</label>
                <textarea
                  rows={2}
                  placeholder="Ghi chú khái quát nội dung tài liệu, cách hướng dẫn học sinh đọc tài liệu mẫu..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="mt-1 block w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs placeholder-slate-400 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50"
                />
              </div>

              {/* Row 6: Interactive Tags lists */}
              <div>
                <label className="block text-xs font-extrabold text-slate-700">Thẻ tag tìm kiếm</label>
                <div className="mt-1 flex flex-wrap gap-1.5 items-center p-2 border border-slate-200 rounded-xl bg-slate-50">
                  {tags.map((tag, idx) => (
                    <span key={idx} className="bg-blue-600 text-white font-bold text-[10px] px-2 py-0.5 rounded-lg flex items-center">
                      <span>{tag}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(idx)}
                        className="ml-1 text-blue-200 hover:text-white"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                  <input
                    type="text"
                    placeholder="Gõ tag bấm Enter"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={handleAddTag}
                    className="border-0 focus:ring-0 p-0 text-xs bg-transparent focus:outline-none text-slate-700 min-w-[120px]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Action footer panels */}
          {status === 'uploading' && (
            <div className="space-y-2 pt-4 border-t border-slate-100 select-none">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Đang xử lý tải lên và kết nối học bạ...</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-600 to-teal-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onCancel}
              disabled={status === 'uploading'}
              className="py-2.5 px-4 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-bold rounded-xl transition-colors cursor-pointer disabled:opacity-50"
            >
              Hủy bỏ
            </button>
            <button
              type="submit"
              disabled={status === 'uploading'}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white font-extrabold text-xs px-5 py-2.5 rounded-xl shadow-md disabled:opacity-50 transition-all cursor-pointer"
            >
              <UploadCloud className="h-4 w-4" />
              <span>ĐĂNG TẢI NGAY</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
