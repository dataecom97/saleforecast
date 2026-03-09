import React, { useState, useRef } from 'react';
import { AnimatePresence } from 'motion/react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Login } from './components/Login';
import { DashboardOverview } from './components/DashboardOverview';
import { ProductAnalysis } from './components/ProductAnalysis';
import { BOMCalculation } from './components/BOMCalculation';
import { ExcelUpload } from './components/ExcelUpload';
import { useDashboard } from './hooks/useDashboard';
import { USERS } from './constants';
import { User } from './types';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'bom' | 'upload'>('overview');
  const [uploadType, setUploadType] = useState<'data' | 'bom'>('data');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    data,
    bomData,
    filterChannel,
    setFilterChannel,
    filterLabel,
    setFilterLabel,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    avgDays,
    setAvgDays,
    bomQuantity,
    setBomQuantity,
    selectedBomProduct,
    setSelectedBomProduct,
    channels,
    labels,
    stats,
    chartData,
    trendingProducts,
    channelDistribution,
    handleFileUpload,
    clearFilters
  } = useDashboard(user);

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const username = formData.get('username') as string;
    const password = formData.get('password') as string;

    const foundUser = USERS.find(u => u.username === username && u.password === password);
    if (foundUser) {
      setUser({
        username: foundUser.username,
        role: foundUser.role,
        displayName: foundUser.displayName
      });
      setLoginError('');
    } else {
      setLoginError('Tên đăng nhập hoặc mật khẩu không đúng');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('overview');
  };

  if (!user) {
    return <Login onLogin={handleLogin} error={loginError} />;
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="lg:ml-64 p-4 lg:p-8">
        <Header activeTab={activeTab} user={user} onLogout={handleLogout} />

        {activeTab !== 'upload' && activeTab !== 'bom' && (
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-wrap items-end gap-4 mb-6">
            <div className="flex-1 min-w-[150px]">
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Kênh</label>
              <select 
                value={filterChannel}
                onChange={(e) => setFilterChannel(e.target.value)}
                className="w-full bg-gray-50 border-none rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 transition-all"
              >
                {channels.map(c => <option key={c} value={c}>{c === 'all' ? 'Tất cả kênh' : c}</option>)}
              </select>
            </div>
            <div className="flex-1 min-w-[150px]">
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Nhãn</label>
              <select 
                value={filterLabel}
                onChange={(e) => setFilterLabel(e.target.value)}
                className="w-full bg-gray-50 border-none rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 transition-all"
              >
                {labels.map(l => <option key={l} value={l}>{l === 'all' ? 'Tất cả nhãn' : l}</option>)}
              </select>
            </div>
            <div className="flex-1 min-w-[150px]">
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Từ ngày</label>
              <input 
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full bg-gray-50 border-none rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 transition-all"
              />
            </div>
            <div className="flex-1 min-w-[150px]">
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Đến ngày</label>
              <input 
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full bg-gray-50 border-none rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 transition-all"
              />
            </div>
            <button 
              onClick={clearFilters}
              className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors"
            >
              Xóa lọc
            </button>
          </div>
        )}

        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <DashboardOverview 
              stats={stats} 
              channelDistribution={channelDistribution} 
              chartData={chartData} 
            />
          )}

          {activeTab === 'products' && (
            <ProductAnalysis 
              trendingProducts={trendingProducts} 
              avgDays={avgDays} 
              setAvgDays={setAvgDays} 
              data={data} 
            />
          )}

          {activeTab === 'bom' && (
            <BOMCalculation 
              bomData={bomData} 
              selectedBomProduct={selectedBomProduct} 
              setSelectedBomProduct={setSelectedBomProduct} 
              bomQuantity={bomQuantity} 
              setBomQuantity={setBomQuantity} 
            />
          )}

          {activeTab === 'upload' && (
            <ExcelUpload 
              uploadType={uploadType} 
              setUploadType={setUploadType} 
              onUploadClick={() => fileInputRef.current?.click()} 
            />
          )}
        </AnimatePresence>

        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={(e) => handleFileUpload(e, uploadType, () => setActiveTab(uploadType === 'data' ? 'overview' : 'bom'))} 
          className="hidden" 
          accept=".xlsx, .xls"
        />
      </main>
    </div>
  );
}
