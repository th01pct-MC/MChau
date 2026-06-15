/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { User, Resource, Collection, ActivityLog, UserRole, VisibilityType, ResourceTypeKey } from './types';

// Import Visual Views
import LoginView from './components/LoginView';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import ClassroomView from './components/ClassroomView';
import UploadView from './components/UploadView';
import CollectionsView from './components/CollectionsView';
import StatisticsView from './components/StatisticsView';
import ActivityLogsView from './components/ActivityLogsView';
import GuideView from './components/GuideView';
import ProfileView from './components/ProfileView';
import ResourceDetailModal from './components/ResourceDetailModal';

// Icons for Edit overlay
import { X, Save, AlertCircle, Menu, BookOpen, GraduationCap, FolderHeart, BarChart3, History, HelpCircle, LogOut } from 'lucide-react';
import { GRADES, TOPICS, LESSONS } from './curriculum';

export default function App() {
  // Session authentication state
  const [user, setUser] = useState<User | null>(null);
  
  // Navigation Routing state
  const [currentRoute, setCurrentRoute] = useState<string>('dashboard');
  
  // Model lists state
  const [resources, setResources] = useState<Resource[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(false);

  // Modal displays state
  const [selectedResForDetail, setSelectedResForDetail] = useState<Resource | null>(null);
  const [selectedResForEdit, setSelectedResForEdit] = useState<Resource | null>(null);
  const [globalSearch, setGlobalSearch] = useState('');
  
  // Mobile sidebar foldout toggles state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Edit resource form state fields
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editGrade, setEditGrade] = useState('10');
  const [editTopic, setEditTopic] = useState('');
  const [editLesson, setEditLesson] = useState('');
  const [editType, setEditType] = useState<ResourceTypeKey>(ResourceTypeKey.WORKSHEET);
  const [editYear, setEditYear] = useState('2025-2026');
  const [editVisibility, setEditVisibility] = useState<VisibilityType>(VisibilityType.PUBLIC);
  const [editTagsInput, setEditTagsInput] = useState('');
  const [editError, setEditError] = useState('');

  // 1. Initial loads triggered on user login
  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [resData, colData, logData] = await Promise.all([
        fetch('/api/resources').then(r => r.json()),
        fetch('/api/collections').then(r => r.json()),
        fetch('/api/logs').then(r => r.json())
      ]);
      setResources(resData);
      setCollections(colData);
      setLogs(logData);
    } catch (e) {
      console.error("Lỗi nạp dữ liệu máy chủ:", e);
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    setCurrentRoute('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentRoute('dashboard');
  };

  // Delete Resource handler
  const handleDeleteResource = async (id: string) => {
    if (!user) return;
    try {
      const response = await fetch(`/api/resources/${id}`, {
        method: 'DELETE',
        headers: {
          'x-user-email': user.email,
          'x-user-name': user.fullName
        }
      });
      if (response.ok) {
        // Sync local caches
        setResources(resources.filter(r => r.id !== id));
        fetchData(); // re-fetch logs & collections
      }
    } catch (e) {
      alert("Xảy ra lỗi khi kết nối máy chủ gỡ tài liệu.");
    }
  };

  // Set up values when triggering edit metadata modal
  const handleTriggerEdit = (res: Resource) => {
    setSelectedResForEdit(res);
    setEditTitle(res.title);
    setEditDescription(res.description);
    setEditGrade(res.gradeId);
    setEditTopic(res.topicId);
    setEditLesson(res.lessonId);
    setEditType(res.resourceTypeKey);
    setEditYear(res.schoolYear);
    setEditVisibility(res.visibility);
    setEditTagsInput(res.tags.join(', '));
    setEditError('');
  };

  // Handle saving modified metadata
  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedResForEdit) return;

    const parsedTags = editTagsInput
      .split(',')
      .map(t => t.trim())
      .filter(t => t !== '');

    try {
      const response = await fetch('/api/resources/meta', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          id: selectedResForEdit.id,
          title: editTitle.trim(),
          description: editDescription.trim(),
          gradeId: editGrade,
          topicId: editTopic,
          lessonId: editLesson,
          resourceTypeKey: editType,
          schoolYear: editYear.trim(),
          visibility: editVisibility,
          tags: parsedTags
        })
      });

      if (response.ok) {
        setSelectedResForEdit(null);
        fetchData(); // reload
      } else {
        const errorData = await response.json();
        setEditError(errorData.error || 'Lỗi cập nhật metadata.');
      }
    } catch (err) {
      setEditError('Không thể kết nối máy chủ để lưu thay đổi.');
    }
  };

  // Multi-column filtering by search term across all resources
  const searchFilteredResources = resources.filter(res => {
    if (!globalSearch.trim()) return true;
    const query = globalSearch.toLowerCase();
    return (
      res.title.toLowerCase().includes(query) ||
      res.description.toLowerCase().includes(query) ||
      res.uploadedBy.toLowerCase().includes(query) ||
      res.fileName.toLowerCase().includes(query) ||
      res.tags.some(tag => tag.toLowerCase().includes(query))
    );
  });

  const getSyllabusTopicsFiltered = () => {
    return TOPICS.filter(t => t.gradeId === editGrade);
  };

  const getSyllabusLessonsFiltered = () => {
    return LESSONS.filter(l => l.topicId === editTopic);
  };

  // Render viewport contents
  const renderView = () => {
    switch (currentRoute) {
      case 'dashboard':
        return (
          <DashboardView
            resources={resources}
            user={user!}
            onNavigate={(route) => setCurrentRoute(route)}
            onViewResource={(res) => setSelectedResForDetail(res)}
          />
        );
      case 'resources':
        return (
          <ClassroomView
            resources={searchFilteredResources}
            user={user!}
            onViewResource={(res) => setSelectedResForDetail(res)}
            onEditResource={handleTriggerEdit}
            onDeleteResource={handleDeleteResource}
            onNavigate={(route) => setCurrentRoute(route)}
          />
        );
      case 'grade-10':
        return (
          <ClassroomView
            gradeId="10"
            resources={searchFilteredResources}
            user={user!}
            onViewResource={(res) => setSelectedResForDetail(res)}
            onEditResource={handleTriggerEdit}
            onDeleteResource={handleDeleteResource}
            onNavigate={(route) => setCurrentRoute(route)}
          />
        );
      case 'grade-11':
        return (
          <ClassroomView
            gradeId="11"
            resources={searchFilteredResources}
            user={user!}
            onViewResource={(res) => setSelectedResForDetail(res)}
            onEditResource={handleTriggerEdit}
            onDeleteResource={handleDeleteResource}
            onNavigate={(route) => setCurrentRoute(route)}
          />
        );
      case 'grade-12':
        return (
          <ClassroomView
            gradeId="12"
            resources={searchFilteredResources}
            user={user!}
            onViewResource={(res) => setSelectedResForDetail(res)}
            onEditResource={handleTriggerEdit}
            onDeleteResource={handleDeleteResource}
            onNavigate={(route) => setCurrentRoute(route)}
          />
        );
      case 'upload-form':
        return (
          <UploadView
            user={user!}
            onUploadSuccess={() => {
              fetchData();
              setCurrentRoute('resources');
            }}
            onCancel={() => setCurrentRoute('resources')}
          />
        );
      case 'collections':
        return (
          <CollectionsView
            collections={collections}
            resources={resources}
            user={user!}
            onRefresh={fetchData}
            onViewResource={(res) => setSelectedResForDetail(res)}
          />
        );
      case 'statistics':
        return <StatisticsView resources={resources} onRefresh={fetchData} />;
      case 'logs':
        return <ActivityLogsView logs={logs} onRefresh={fetchData} />;
      case 'guide':
        return <GuideView />;
      case 'profile':
        return (
          <ProfileView
            user={user!}
            resources={resources}
            onViewResource={(res) => setSelectedResForDetail(res)}
          />
        );
      default:
        return <div className="p-8 text-center text-slate-500 font-bold">Trang đang trong lộ trình số hóa dữ liệu.</div>;
    }
  };

  // Secure Entry gate
  if (!user) {
    return <LoginView onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70 font-sans" id="application-layout">
      {/* Visual top navbar */}
      <Navbar
        user={user}
        onLogout={handleLogout}
        searchTerm={globalSearch}
        onSearchChange={setGlobalSearch}
        onNavigate={(route) => {
          setCurrentRoute(route);
          setMobileMenuOpen(false);
        }}
      />

      {/* Main double split frame */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Desktop Sidebar */}
        <Sidebar
          currentRoute={currentRoute}
          onNavigate={(route) => {
            setCurrentRoute(route);
            setMobileMenuOpen(false);
          }}
          user={user}
          onLogout={handleLogout}
        />

        {/* Content body viewport */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-20 relative max-h-[calc(100vh-4rem)] scrollbar-thin">
          {renderView()}
        </main>
      </div>

      {/* MOBILE FLOATING TAB NAVIGATOR (Handheld Viewport Comfort) */}
      <div className="fixed bottom-0 inset-x-0 bg-slate-900 border-t border-slate-800 text-slate-400 h-14 z-40 flex items-center justify-around md:hidden px-3">
        {[
          { id: 'dashboard', name: 'Trang chủ', icon: BookOpen },
          { id: 'grade-10', name: 'Lớp 10', icon: GraduationCap },
          { id: 'grade-11', name: 'Lớp 11', icon: GraduationCap },
          { id: 'grade-12', name: 'Lớp 12', icon: GraduationCap },
          { id: 'collections', name: 'Bộ tập', icon: FolderHeart }
        ].map(item => {
          const Icon = item.icon;
          const active = currentRoute === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentRoute(item.id)}
              className={`flex flex-col items-center justify-center p-1.5 transition-colors cursor-pointer ${
                active ? 'text-blue-500 font-extrabold' : 'hover:text-slate-200'
              }`}
            >
              <Icon className="h-4.5 w-4.5" />
              <span className="text-[9px] mt-1 font-bold font-sans">{item.name}</span>
            </button>
          );
        })}
      </div>

      {/* MODAL 1: detailed inspector block */}
      {selectedResForDetail && (
        <ResourceDetailModal
          resource={selectedResForDetail}
          user={user}
          onClose={() => setSelectedResForDetail(null)}
          onRefreshList={fetchData}
        />
      )}

      {/* MODAL 2: Admin/Teacher EDIT details parameters dialog */}
      {selectedResForEdit && (
        <div id="edit-overlay-backdrop" className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl border border-slate-100 flex flex-col select-none animate-slide-up">
            <div className="p-4 px-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <h3 className="font-extrabold text-sm text-slate-800 uppercase tracking-tight">HIỆU CHỈNH SỬA THÔNG TIN BIÊN MỤC</h3>
              <button
                onClick={() => setSelectedResForEdit(null)}
                className="p-1.5 hover:bg-slate-200 rounded-full text-slate-400 hover:text-slate-700 transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-6 space-y-4 overflow-y-auto max-h-[75vh]">
              {editError && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-800 rounded-xl text-xs font-bold flex items-center space-x-2">
                  <AlertCircle className="h-4.5 w-4.5 text-red-500" />
                  <span>{editError}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-extrabold text-slate-700">Tên/Tiêu đề học liệu</label>
                <input
                  type="text"
                  required
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 bg-slate-50 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 font-sans">Khối đào tạo</label>
                  <select
                    value={editGrade}
                    onChange={(e) => setEditGrade(e.target.value)}
                    className="mt-1 block w-full px-3 py-1.8 border border-slate-200 rounded-xl text-xs bg-slate-50 text-slate-800 font-bold"
                  >
                    {GRADES.map(g => (
                      <option key={g.id} value={g.id}>{g.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-700">Loại học cụ</label>
                  <select
                    value={editType}
                    onChange={(e) => setEditType(e.target.value as ResourceTypeKey)}
                    className="mt-1 block w-full px-3 py-1.8 border border-slate-200 rounded-xl text-xs bg-slate-50 text-slate-800 font-bold"
                  >
                    <option value={ResourceTypeKey.POWERPOINT}>Bài giảng PowerPoint</option>
                    <option value={ResourceTypeKey.WORKSHEET}>Phiếu học tập</option>
                    <option value={ResourceTypeKey.TEST}>Đề kiểm tra</option>
                    <option value={ResourceTypeKey.VIDEO}>Video hướng dẫn</option>
                    <option value={ResourceTypeKey.IMAGE}>Hình ảnh minh họa</option>
                    <option value={ResourceTypeKey.PRACTICE}>File thực hành</option>
                    <option value={ResourceTypeKey.MINDMAP}>Sơ đồ tư duy</option>
                  </select>
                </div>
              </div>

              {/* Nested Topics & Lessons edits */}
              <div>
                <label className="block text-xs font-extrabold text-slate-700">Chủ đề bài dạy</label>
                <select
                  value={editTopic}
                  onChange={(e) => setEditTopic(e.target.value)}
                  className="mt-1 block w-full px-3 py-1.8 border border-slate-200 rounded-xl text-xs bg-slate-50 text-slate-850"
                >
                  <option value="">-- Chọn chủ đề bài giảng --</option>
                  {getSyllabusTopicsFiltered().map(t => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 font-sans">Bài giảng cụ thể</label>
                <select
                  value={editLesson}
                  onChange={(e) => setEditLesson(e.target.value)}
                  disabled={!editTopic}
                  className="mt-1 block w-full px-3 py-1.8 border border-slate-200 rounded-xl text-xs bg-slate-50 text-slate-800 disabled:opacity-50"
                >
                  <option value="">-- Chọn bài học bọc --</option>
                  {getSyllabusLessonsFiltered().map(l => (
                    <option key={l.id} value={l.id}>{l.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700">Khung niên khóa</label>
                  <input
                    type="text"
                    value={editYear}
                    onChange={(e) => setEditYear(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 bg-slate-50 focus:outline-none focus:ring-1"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-700">Quyền bảo mật xem</label>
                  <select
                    value={editVisibility}
                    onChange={(e) => setEditVisibility(e.target.value as VisibilityType)}
                    className="mt-1 block w-full px-3 py-1.8 border border-slate-200 rounded-xl text-xs bg-slate-50 font-bold"
                  >
                    <option value={VisibilityType.PUBLIC}>Công khai ngoài trường</option>
                    <option value={VisibilityType.STUDENT_DOWN}>Học sinh tải về</option>
                    <option value={VisibilityType.STUDENT_VIEW}>Học sinh chỉ được xem</option>
                    <option value={VisibilityType.PRIVATE}>Riêng tư (Chỉ GV xem)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700">Mô tả khái quát nội dung</label>
                <textarea
                  rows={2}
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 bg-slate-50 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700">Các Thẻ Tags (Phân tách bằng dấu phẩy)</label>
                <input
                  type="text"
                  value={editTagsInput}
                  onChange={(e) => setEditTagsInput(e.target.value)}
                  placeholder="Thuyết trình, Đề cương ôn tập, Python..."
                  className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-900 bg-slate-50 focus:outline-none"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSelectedResForEdit(null)}
                  className="py-2.5 px-4 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-semibold rounded-xl transition"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs px-5 py-2.5 rounded-xl shadow-md cursor-pointer"
                >
                  <Save className="h-4 w-4" />
                  <span>LƯU THAY ĐỔI</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
