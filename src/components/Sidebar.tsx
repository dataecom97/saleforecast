import React from 'react';
import { format } from 'date-fns';
import { 
  LayoutDashboard, Package, Layers, Upload, TrendingUp
} from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: 'overview' | 'products' | 'bom' | 'upload') => void;
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 z-50 hidden lg:flex flex-col">
      <div className="p-6 border-bottom border-gray-100">
        <div className="flex items-center gap-2 text-indigo-600 font-bold text-xl">
          <TrendingUp size={28} />
          <span>SalesForecast</span>
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        <button 
          onClick={() => setActiveTab('overview')}
          className={cn(
            "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
            activeTab === 'overview' ? "bg-indigo-50 text-indigo-600 font-semibold" : "text-gray-500 hover:bg-gray-50"
          )}
        >
          <LayoutDashboard size={20} />
          <span>Tổng quan</span>
        </button>
        <button 
          onClick={() => setActiveTab('products')}
          className={cn(
            "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
            activeTab === 'products' ? "bg-indigo-50 text-indigo-600 font-semibold" : "text-gray-500 hover:bg-gray-50"
          )}
        >
          <Package size={20} />
          <span>Sản phẩm & Trend</span>
        </button>
        <button 
          onClick={() => setActiveTab('bom')}
          className={cn(
            "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
            activeTab === 'bom' ? "bg-indigo-50 text-indigo-600 font-semibold" : "text-gray-500 hover:bg-gray-50"
          )}
        >
          <Layers size={20} />
          <span>Bom nguyên vật liệu</span>
        </button>
        <button 
          onClick={() => setActiveTab('upload')}
          className={cn(
            "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
            activeTab === 'upload' ? "bg-indigo-50 text-indigo-600 font-semibold" : "text-gray-500 hover:bg-gray-50"
          )}
        >
          <Upload size={20} />
          <span>Nhập dữ liệu</span>
        </button>
      </nav>

      <div className="p-4 border-t border-gray-100">
        <div className="bg-indigo-600 rounded-2xl p-4 text-white">
          <p className="text-xs opacity-80 mb-1">Dữ liệu cập nhật lúc</p>
          <p className="text-sm font-medium">{format(new Date(), 'HH:mm - dd/MM/yyyy')}</p>
        </div>
      </div>
    </aside>
  );
}
