import React from 'react';
import { User as UserIcon, LogOut } from 'lucide-react';
import { User } from '../types';

interface HeaderProps {
  activeTab: string;
  user: User;
  onLogout: () => void;
}

export function Header({ activeTab, user, onLogout }: HeaderProps) {
  const getTitle = () => {
    switch (activeTab) {
      case 'overview': return "Bảng điều khiển tổng quan";
      case 'products': return "Phân tích Sản phẩm & Xu hướng";
      case 'bom': return "Tính toán Bom nguyên vật liệu";
      case 'upload': return "Nhập dữ liệu từ Excel";
      default: return "";
    }
  };

  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">
          {getTitle()}
        </h1>
        <p className="text-gray-500 mt-1">Theo dõi hiệu suất bán hàng và kế hoạch sản xuất</p>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-gray-900">{user.displayName}</p>
            <div className="flex items-center justify-end gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Đang đăng nhập</span>
            </div>
          </div>
          <div className="relative group">
            <button className="w-10 h-10 bg-white border border-gray-200 rounded-xl flex items-center justify-center text-gray-600 hover:border-indigo-600 hover:text-indigo-600 transition-all shadow-sm">
              <UserIcon size={20} />
            </button>
            
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
              <div className="px-4 py-2 border-b border-gray-50 sm:hidden">
                <p className="text-sm font-bold text-gray-900">{user.displayName}</p>
                <p className="text-[10px] text-emerald-600 font-bold uppercase">Đang đăng nhập</p>
              </div>
              <button 
                onClick={onLogout}
                className="w-full flex items-center gap-3 px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 transition-colors"
              >
                <LogOut size={16} />
                <span className="font-medium">Đăng xuất</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
