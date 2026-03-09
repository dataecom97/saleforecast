import React from 'react';
import { motion } from 'motion/react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  ComposedChart, Area, Cell, PieChart, Pie, Line
} from 'recharts';
import { ShoppingCart, TrendingUp, Factory, Package, Filter } from 'lucide-react';
import { StatCard } from './StatCard';
import { ProgressBar } from './ProgressBar';
import { DashboardStats } from '../types';

interface DashboardOverviewProps {
  stats: DashboardStats;
  channelDistribution: any[];
  chartData: any[];
}

export function DashboardOverview({ stats, channelDistribution, chartData }: DashboardOverviewProps) {
  return (
    <motion.div 
      key="overview"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6 w-full"
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Tổng xuất kho" 
          value={stats.totalSales.toLocaleString()} 
          icon={<ShoppingCart className="text-blue-600" />}
          trend="+12.5%"
          color="blue"
        />
        <StatCard 
          title="Tổng Forecast" 
          value={stats.totalForecast.toLocaleString()} 
          icon={<TrendingUp className="text-indigo-600" />}
          trend="+5.2%"
          color="indigo"
        />
        <StatCard 
          title="Kế hoạch sản xuất" 
          value={stats.totalProduction.toLocaleString()} 
          icon={<Factory className="text-emerald-600" />}
          trend="-2.1%"
          color="emerald"
        />
        <StatCard 
          title="Tồn kho thực tế" 
          value={stats.totalInventory.toLocaleString()} 
          icon={<Package className="text-amber-600" />}
          trend="+8.4%"
          color="amber"
        />
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg">Hiệu suất mục tiêu</h3>
            <Filter size={18} className="text-gray-400" />
          </div>
          <div className="space-y-6">
            <ProgressBar 
              label="Xuất kho / Forecast" 
              value={stats.salesVsForecast} 
              color="bg-blue-500" 
            />
            <ProgressBar 
              label="Kế hoạch SX / Forecast" 
              value={stats.productionVsForecast} 
              color="bg-emerald-500" 
            />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-lg mb-6">Phân bổ kênh bán hàng</h3>
          <div className="h-[200px] w-full min-w-0">
            <ResponsiveContainer width="99%" height="100%" minWidth={0} minHeight={0} debounce={100}>
              <PieChart>
                <Pie
                  data={channelDistribution}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {channelDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Main Chart */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="font-bold text-lg">Diễn biến Forecast & Xuất kho</h3>
            <p className="text-sm text-gray-500">Dữ liệu theo ngày trong tháng</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <span className="w-3 h-3 rounded-full bg-blue-500"></span> Xuất kho
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <span className="w-3 h-3 rounded-full bg-indigo-200"></span> Forecast
            </div>
          </div>
        </div>
        <div className="h-[350px] w-full min-w-0">
          <ResponsiveContainer width="99%" height="100%" minWidth={0} minHeight={0} debounce={100}>
            <ComposedChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              <Area type="monotone" dataKey="forecast" fill="#e0e7ff" stroke="#818cf8" strokeWidth={2} />
              <Bar dataKey="sales" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={20} />
              <Line type="monotone" dataKey="production" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
}
