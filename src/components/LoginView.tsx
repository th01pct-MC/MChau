/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BookOpen, LogIn, Sparkles, BookMarked, ShieldAlert } from 'lucide-react';

interface LoginViewProps {
  onLoginSuccess: (user: any) => void;
}

export default function LoginView({ onLoginSuccess }: LoginViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('123'); // Default pre-fill for ease of use
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleQuickLogin = async (selectedEmail: string) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: selectedEmail, password: '123' })
      });
      const data = await response.json();
      if (response.ok) {
        onLoginSuccess(data);
      } else {
        setError(data.error || 'Đăng nhập không thành công');
      }
    } catch (err) {
      setError('Lỗi kết nối cơ sở dữ liệu. Vui lòng kiểm tra máy chủ.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Vui lòng nhập địa chỉ email giảng dạy/học sinh');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (response.ok) {
        onLoginSuccess(data);
      } else {
        setError(data.error || 'Email hoặc mật khẩu không chính xác!');
      }
    } catch (err) {
      setError('Lỗi kết nối máy chủ. Vui lòng thử lại!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="login-container" className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Visual background flourishes */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-100 rounded-full filter blur-3xl opacity-50 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-100 rounded-full filter blur-3xl opacity-50 translate-x-1/2 translate-y-1/2"></div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-500/20">
          <BookOpen className="h-8 w-8" />
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold tracking-tight text-slate-900">
          THƯ VIỆN HỌC LIỆU TIN HỌC
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600 font-medium tracking-wide">
          Hệ thống Quản lý và Chia sẻ Đồ dùng dạy học THPT
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4 sm:px-0">
        <div className="bg-white py-8 px-6 shadow-xl rounded-2xl border border-slate-100 sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="rounded-lg bg-red-50 p-4 border border-red-200">
                <div className="flex">
                  <ShieldAlert className="h-5 w-5 text-red-500 mr-2 flex-shrink-0" />
                  <div className="text-sm font-medium text-red-800">{error}</div>
                </div>
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-slate-700">
                Địa chỉ Email
              </label>
              <div className="mt-1 relative">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="giao-vien@thpt.edu.vn hoặc hocsinh@..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="appearance-none block w-full px-4 py-3 border border-slate-200 rounded-xl placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-colors text-slate-900"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-semibold text-slate-700">
                  Mật khẩu đăng nhập
                </label>
                <span className="text-xs text-slate-400">Mặc định: 123</span>
              </div>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="appearance-none block w-full px-4 py-3 border border-slate-200 rounded-xl placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-colors text-slate-900"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  defaultChecked
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-slate-600 font-medium selection:bg-blue-100">
                  Ghi nhớ đăng nhập
                </label>
              </div>
              <div className="text-slate-500 italic">Quên mật khẩu? Liên hệ Admin</div>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-md text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-all cursor-pointer"
              >
                {loading ? 'Đang xác thực...' : 'ĐĂNG NHẬP VÀO HỆ THỐNG'}
              </button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-100" />
              </div>
              <div className="relative flex justify-center text-xs uppercase font-semibold">
                <span className="bg-white px-3 text-slate-400 tracking-wider">Tài khoản trải nghiệm nhanh</span>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <button
                type="button"
                id="btn-login-admin"
                onClick={() => handleQuickLogin('th01pct@gmail.com')}
                className="w-full flex items-center justify-between px-4 py-2 border border-blue-100 bg-blue-50/50 hover:bg-blue-50 text-blue-800 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
              >
                <span className="flex items-center">
                  <span className="h-2 w-2 rounded-full bg-blue-600 mr-2"></span>
                  GV. Hà Thị Minh Châu (Quản trị viên)
                </span>
                <span className="text-slate-400 text-[10px]">Mật khẩu: 123</span>
              </button>

              <button
                type="button"
                id="btn-login-teacher"
                onClick={() => handleQuickLogin('dung.nt@thpt.edu.vn')}
                className="w-full flex items-center justify-between px-4 py-2 border border-slate-100 bg-slate-50 hover:bg-slate-100/80 text-slate-800 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
              >
                <span className="flex items-center">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 mr-2"></span>
                  GV. Nguyễn Tấn Dũng (Giáo viên)
                </span>
                <span className="text-slate-400 text-[10px]">Mật khẩu: 123</span>
              </button>

              <button
                type="button"
                id="btn-login-student"
                onClick={() => handleQuickLogin('student@thpt.edu.vn')}
                className="w-full flex items-center justify-between px-4 py-2 border border-slate-100 bg-slate-50 hover:bg-slate-100/80 text-slate-800 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
              >
                <span className="flex items-center">
                  <span className="h-2 w-2 rounded-full bg-amber-500 mr-2"></span>
                  Học sinh Tin học (Chỉ xem/tải tài liệu)
                </span>
                <span className="text-slate-400 text-[10px]">Mật khẩu: 123</span>
              </button>
            </div>
          </div>
        </div>

        {/* Branding badge */}
        <div className="mt-6 flex justify-center items-center text-xs text-slate-400 font-medium">
          <BookMarked className="h-4 w-4 mr-1 text-slate-300" />
          <span>Xây dựng theo chương trình Tin học GDPT 2018</span>
        </div>
      </div>
    </div>
  );
}
