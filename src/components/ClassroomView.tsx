/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import {
  FileText,
  Presentation,
  Award,
  Video,
  Image as ImageIcon,
  Code,
  Network,
  ChevronDown,
  Filter,
  ArrowUpDown,
  BookOpen,
  Search,
  Plus,
  Bookmark,
  Compass,
  LayoutGrid,
  Sparkles,
  RefreshCw,
  Clock
} from 'lucide-react';
import { Grade, Topic, Lesson, Resource, ResourceTypeKey, VisibilityType, User, UserRole } from '../types';
import { GRADES, TOPICS, LESSONS, RESOURCE_TYPES } from '../curriculum';
import ResourceCard from './ResourceCard';

interface ClassroomViewProps {
  gradeId?: string; // If undefined, show general library (with grade selector)
  resources: Resource[];
  user: User;
  onViewResource: (res: Resource) => void;
  onEditResource: (res: Resource) => void;
  onDeleteResource: (id: string) => void;
  onNavigate: (route: string) => void;
}

export default function ClassroomView({
  gradeId,
  resources,
  user,
  onViewResource,
  onEditResource,
  onDeleteResource,
  onNavigate
}: ClassroomViewProps) {
  const isTeacherOrAdmin = user.role === UserRole.ADMIN || user.role === UserRole.TEACHER;

  // Active filters State
  const [selectedTopicId, setSelectedTopicId] = useState<string>('all');
  const [selectedLessonId, setSelectedLessonId] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('newest'); // newest | popular | title
  const [subSearch, setSubSearch] = useState<string>('');
  const [selectedGradeId, setSelectedGradeId] = useState<string>(gradeId || 'all');

  // If gradeId changes, reset specific filters
  React.useEffect(() => {
    setSelectedGradeId(gradeId || 'all');
    setSelectedTopicId('all');
    setSelectedLessonId('all');
    setSelectedType('all');
    setSubSearch('');
  }, [gradeId]);

  // Filter topics and lessons list
  const filteredTopics = useMemo(() => {
    const currentGrade = gradeId || (selectedGradeId !== 'all' ? selectedGradeId : null);
    if (!currentGrade) return TOPICS; 
    return TOPICS.filter(t => t.gradeId === currentGrade);
  }, [gradeId, selectedGradeId]);

  const filteredLessons = useMemo(() => {
    if (selectedTopicId === 'all') {
      const currentGrade = gradeId || (selectedGradeId !== 'all' ? selectedGradeId : null);
      if (!currentGrade) return LESSONS;
      return LESSONS.filter(l => l.gradeId === currentGrade);
    }
    return LESSONS.filter(l => l.topicId === selectedTopicId);
  }, [gradeId, selectedGradeId, selectedTopicId]);

  // Fully compiled filtered resources
  const processedResources = useMemo(() => {
    let result = [...resources];

    // Filter by grade
    const activeGrade = gradeId || (selectedGradeId !== 'all' ? selectedGradeId : null);
    if (activeGrade) {
      result = result.filter(r => r.gradeId === activeGrade);
    }

    // Filter by topic
    if (selectedTopicId !== 'all') {
      result = result.filter(r => r.topicId === selectedTopicId);
    }

    // Filter by lesson
    if (selectedLessonId !== 'all') {
      result = result.filter(r => r.lessonId === selectedLessonId);
    }

    // Filter by resource type
    if (selectedType !== 'all') {
      result = result.filter(r => r.resourceTypeKey === selectedType);
    }

    // Filter by sub search bar
    if (subSearch.trim() !== '') {
      const query = subSearch.toLowerCase();
      result = result.filter(
        r =>
          r.title.toLowerCase().includes(query) ||
          r.description.toLowerCase().includes(query) ||
          r.fileName.toLowerCase().includes(query) ||
          r.uploadedBy.toLowerCase().includes(query) ||
          r.tags.some(t => t.toLowerCase().includes(query))
      );
    }

    // Sort result
    if (sortBy === 'newest') {
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else if (sortBy === 'popular') {
      result.sort((a, b) => b.downloadCount - a.downloadCount);
    } else if (sortBy === 'title') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [resources, gradeId, selectedGradeId, selectedTopicId, selectedLessonId, selectedType, subSearch, sortBy]);

  const getGradeName = (gid: string) => {
    return GRADES.find(g => g.id === gid)?.name || `Tin học Lớp ${gid}`;
  };

  const getIconForType = (key: ResourceTypeKey) => {
    const item = RESOURCE_TYPES.find(r => r.key === key);
    return item ? item.name : key;
  };

  const resetAllFilters = () => {
    setSelectedTopicId('all');
    setSelectedLessonId('all');
    setSelectedType('all');
    setSubSearch('');
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 relative" id="classroom-explorer">
      {/* 1. TOPIC & LESSON HIERARCHY LEFT SIDEBAR (Sticky on desktop) */}
      <div className="w-full lg:w-80 bg-white border border-slate-200 rounded-2xl p-4 shrink-0 shadow-sm max-h-[calc(100vh-8rem)] overflow-y-auto sticky top-20 scrollbar-thin">
        <div className="flex items-center space-x-2 border-b border-slate-100 pb-3 mb-4">
          <BookOpen className="h-5 w-5 text-blue-600" />
          <h3 className="font-extrabold text-sm text-slate-800 uppercase tracking-tight">Cấu trúc Chương trình</h3>
        </div>

        {/* General Library grade selector */}
        {!gradeId && (
          <div className="mb-4">
            <span className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5">Lọc nhanh khối lớp</span>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { id: 'all', name: 'Tất cả' },
                { id: '10', name: 'Lớp 10' },
                { id: '11', name: 'Lớp 11' },
                { id: '12', name: 'Lớp 12' }
              ].map(g => (
                <button
                  key={g.id}
                  onClick={() => {
                    setSelectedGradeId(g.id);
                    setSelectedTopicId('all');
                    setSelectedLessonId('all');
                  }}
                  className={`py-1.5 px-2 rounded-xl text-center text-xs font-bold font-sans transition-colors cursor-pointer ${
                    selectedGradeId === g.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-100'
                  }`}
                >
                  {g.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Home/Reset button in syllabus menu */}
        <button
          onClick={() => {
            setSelectedTopicId('all');
            setSelectedLessonId('all');
          }}
          className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-2.5 mb-4 group transition-colors cursor-pointer ${
            selectedTopicId === 'all'
              ? 'bg-blue-50 text-blue-700 border border-blue-100'
              : 'hover:bg-slate-50 text-slate-600'
          }`}
        >
          <Compass className="h-4.5 w-4.5 text-blue-500" />
          <span className="flex-1">Tất cả bài học</span>
          <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-md font-bold font-mono">
            {resources.filter(r => !gradeId || r.gradeId === gradeId).length}
          </span>
        </button>

        {/* Topics Accordion list */}
        <div className="space-y-4">
          <span className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1">Chủ đề bài dạy</span>
          {filteredTopics.map((topic) => {
            const isTopicSelected = selectedTopicId === topic.id;
            const topicLessonIds = LESSONS.filter(l => l.topicId === topic.id).map(l => l.id);
            const topicResourceCount = resources.filter(r => r.topicId === topic.id).length;

            return (
              <div key={topic.id} className="space-y-1">
                <button
                  onClick={() => {
                    setSelectedTopicId(isTopicSelected ? 'all' : topic.id);
                    setSelectedLessonId('all'); // Clear specific lesson on switching topic
                  }}
                  className={`w-full text-left p-2.5 rounded-xl text-xs font-bold transition-all duration-200 border cursor-pointer ${
                    isTopicSelected
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/10'
                      : 'bg-slate-50 border-slate-100 text-slate-700 hover:bg-slate-100 hover:border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span className="flex-1 font-sans mr-2 line-clamp-3 leading-normal">
                      {topic.name}
                    </span>
                    <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 mt-0.5 rounded-md ${
                      isTopicSelected ? 'bg-blue-500 text-white' : 'bg-slate-200 text-slate-650'
                    }`}>
                      {topicResourceCount}
                    </span>
                  </div>
                </button>

                {/* Lessons belonging to this Topic (Rendered when Topic is selected or browsing globally) */}
                {isTopicSelected && (
                  <div className="pl-3 py-1 space-y-1.5 border-l border-blue-200 mt-1.5">
                    {filteredLessons.map((lesson) => {
                      const isLessonSelected = selectedLessonId === lesson.id;
                      const lessonCount = resources.filter(r => r.lessonId === lesson.id).length;
                      return (
                        <button
                          key={lesson.id}
                          onClick={() => setSelectedLessonId(isLessonSelected ? 'all' : lesson.id)}
                          className={`w-full text-left px-2.5 py-1.5 rounded-lg text-[11px] font-bold tracking-wide transition-all relative flex items-center justify-between cursor-pointer ${
                            isLessonSelected
                              ? 'text-blue-700 bg-blue-100/60 font-black'
                              : 'text-slate-500 hover:text-slate-800'
                          }`}
                        >
                          <span className="flex-1 mr-2 leading-relaxed truncate-3-lines">{lesson.name}</span>
                          <span className={`text-[9px] font-mono px-1.5 py-0.2 rounded font-bold shrink-0 ${
                            isLessonSelected ? 'bg-blue-200 text-blue-800' : 'bg-slate-100 text-slate-400'
                          }`}>
                            {lessonCount}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. MAIN LEARNING RESOURCES GRID & FILTER TOOLBAR */}
      <div className="flex-1 space-y-6">
        {/* Header Title with stats */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 flex items-center">
              <span>{gradeId ? getGradeName(gradeId) : (selectedGradeId === 'all' ? 'Kho học liệu chung' : getGradeName(selectedGradeId))}</span>
              <div className="bg-blue-100 text-blue-700 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold ml-2">
                {processedResources.length} tệp
              </div>
            </h2>
            {selectedTopicId !== 'all' && (
              <p className="text-slate-500 text-xs mt-1.5 font-semibold">
                Đang xem:{' '}
                <span className="text-blue-600">
                  {TOPICS.find(t => t.id === selectedTopicId)?.name}
                </span>
                {selectedLessonId !== 'all' && (
                  <>
                    {' '}→{' '}
                    <span className="text-emerald-600 font-bold">
                      {LESSONS.find(l => l.id === selectedLessonId)?.name}
                    </span>
                  </>
                )}
              </p>
            )}
          </div>

          <div className="flex items-center space-x-3">
            {isTeacherOrAdmin && (
              <button
                id="btn-upload-classroom-top"
                onClick={() => onNavigate('upload-form')}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Số hóa tài liệu</span>
              </button>
            )}
          </div>
        </div>

        {/* Filters and search card toolbar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Context searching */}
            <div className="relative w-full md:w-80">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </span>
              <input
                type="text"
                placeholder="Lọc kết quả tìm kiếm..."
                value={subSearch}
                onChange={(e) => setSubSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 rounded-xl text-xs placeholder-slate-400 text-slate-900 bg-slate-50"
              />
            </div>

            {/* Sorters and helpers */}
            <div className="flex items-center space-x-4 w-full md:w-auto justify-end">
              <div className="flex items-center space-x-1">
                <ArrowUpDown className="h-4 w-4 text-slate-400" />
                <span className="text-xs text-slate-500 font-semibold select-none">Sắp xếp:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-xs font-bold text-slate-700 focus:outline-none border-b border-dashed border-slate-300 py-0.5 cursor-pointer"
                >
                  <option value="newest">Ngày tải lên: Mới nhất</option>
                  <option value="popular">Tải xuống: Nhiều nhất</option>
                  <option value="title">Tên học liệu: A → Z</option>
                </select>
              </div>

              {(selectedTopicId !== 'all' || selectedType !== 'all' || subSearch !== '') && (
                <button
                  onClick={resetAllFilters}
                  className="inline-flex items-center text-xs text-red-500 hover:text-red-700 font-bold cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5 mr-1" />
                  <span>Xóa bộ lọc</span>
                </button>
              )}
            </div>
          </div>

          {/* Type filters Chips */}
          <div className="border-t border-slate-100 pt-3 flex items-center gap-2 overflow-x-auto scrollbar-none pb-1">
            <span className="text-xs text-slate-400 font-bold select-none shrink-0 pr-1">Loại học liệu:</span>
            {[
              { id: 'all', name: 'Tất cả loại', icon: LayoutGrid },
              { id: ResourceTypeKey.POWERPOINT, name: 'Bài giảng PPT', icon: Presentation },
              { id: ResourceTypeKey.WORKSHEET, name: 'Phiếu học tập', icon: FileText },
              { id: ResourceTypeKey.TEST, name: 'Đề kiểm tra', icon: Award },
              { id: ResourceTypeKey.VIDEO, name: 'Video hướng dẫn', icon: Video },
              { id: ResourceTypeKey.IMAGE, name: 'Hình minh họa', icon: ImageIcon },
              { id: ResourceTypeKey.PRACTICE, name: 'Tệp thực hành', icon: Code },
              { id: ResourceTypeKey.MINDMAP, name: 'Sơ đồ tư duy', icon: Network }
            ].map((type) => {
              const Icon = type.icon;
              const isSelected = selectedType === type.id;
              return (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-bold tracking-wide transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/10'
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border-slate-200/60'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="whitespace-nowrap">{type.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Resources loop grids */}
        {processedResources.length === 0 ? (
          /* Empty state */
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm flex flex-col items-center justify-center">
            <div className="h-20 w-20 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 mb-4 border border-dashed border-slate-200">
              <Compass className="h-10 w-10 text-slate-400" />
            </div>
            <h3 className="text-base font-extrabold text-slate-800">Chưa tìm thấy học liệu phù hợp</h3>
            <p className="text-slate-500 text-xs mt-2 max-w-sm mx-auto leading-relaxed font-medium">
              Hiện tại không tìm thấy học liệu nào tương ứng với điều kiện tìm kiếm và khối bài giảng tuyển chọn.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <button
                onClick={resetAllFilters}
                className="py-2.5 px-4 bg-slate-105 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors border border-slate-200 cursor-pointer"
              >
                Reset tìm kiếm & lọc
              </button>
              {isTeacherOrAdmin && (
                <button
                  onClick={() => onNavigate('upload-form')}
                  className="py-2.5 px-5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-colors shadow-md shadow-blue-500/10 cursor-pointer"
                >
                  Tải học liệu lên ngay
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {processedResources.map((res) => (
              <ResourceCard
                key={res.id}
                resource={res}
                user={user}
                onView={onViewResource}
                onEdit={onEditResource}
                onDelete={onDeleteResource}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
