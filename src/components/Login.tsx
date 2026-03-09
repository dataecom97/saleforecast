import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, AlertCircle, User as UserIcon, Lock } from 'lucide-react';

interface LoginProps {
  onLogin: (e: React.FormEvent<HTMLFormElement>) => void;
  error: string;
}

export function Login({ onLogin, error }: LoginProps) {
  return (
    <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-xl shadow-indigo-100 border border-gray-100 overflow-hidden"
      >
        <div className="bg-indigo-600 p-8 text-white text-center">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
            <TrendingUp size={32} />
          </div>
          <h2 className="text-2xl font-bold">SalesForecast Login</h2>
          <p className="text-indigo-100 text-sm mt-2">Vui lòng đăng nhập để tiếp tục</p>
        </div>
        
        <form onSubmit={onLogin} className="p-8 space-y-6">
          {error && (
            <div className="p-4 bg-rose-50 border border-rose-100 text-rose-600 text-sm rounded-xl flex items-center gap-2">
              <AlertCircle size={18} />
              {error}
            </div>
          )}
          
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2 ml-1">Tên đăng nhập</label>
              <div className="relative">
                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  name="username"
                  type="text" 
                  required
                  className="w-full bg-gray-50 border-none rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                  placeholder="Nhập tên đăng nhập..."
                />
              </div>
            </div>
            
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2 ml-1">Mật khẩu</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  name="password"
                  type="password" 
                  required
                  className="w-full bg-gray-50 border-none rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                  placeholder="Nhập mật khẩu..."
                />
              </div>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
          >
            Đăng nhập
          </button>
          
          <div className="text-center">
            <p className="text-xs text-gray-400">Liên hệ quản trị viên nếu bạn quên mật khẩu</p>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
