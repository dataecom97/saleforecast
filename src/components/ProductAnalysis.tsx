import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, ArrowUpRight, ArrowDownRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { ProductTrend, SalesData } from '../types';

interface ProductAnalysisProps {
  trendingProducts: ProductTrend[];
  avgDays: number;
  setAvgDays: (days: number) => void;
  data: SalesData[];
}

export function ProductAnalysis({ trendingProducts, avgDays, setAvgDays, data }: ProductAnalysisProps) {
  return (
    <motion.div 
      key="products"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6 w-full"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-50 flex items-center justify-between">
            <h3 className="font-bold text-lg">Hiệu suất theo sản phẩm</h3>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">Số ngày tính AVG:</span>
                <input 
                  type="number" 
                  min="1" 
                  max="30"
                  value={avgDays}
                  onChange={(e) => setAvgDays(Number(e.target.value))}
                  className="w-16 bg-gray-50 border border-gray-200 rounded-lg px-2 py-1 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <button className="text-indigo-600 text-sm font-medium hover:underline">Xem tất cả</button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4 font-semibold">Sản phẩm</th>
                  <th className="px-6 py-4 font-semibold">Nhãn</th>
                  <th className="px-6 py-4 font-semibold">Xuất kho</th>
                  <th className="px-6 py-4 font-semibold">Avg {avgDays} Ngày</th>
                  <th className="px-6 py-4 font-semibold">Tăng trưởng</th>
                  <th className="px-6 py-4 font-semibold">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {trendingProducts.map((p, i) => {
                  const productInfo = data.find(d => d.productName === p.productName);
                  return (
                    <tr key={i} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-medium">{p.productName}</div>
                        {productInfo?.label && (
                          <div className="text-[10px] text-indigo-500 font-bold uppercase">{productInfo.label}</div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">{productInfo?.label || '-'}</td>
                      <td className="px-6 py-4">{p.currentSales.toLocaleString()}</td>
                      <td className="px-6 py-4 text-gray-500">{p.avgSales.toFixed(1)}</td>
                      <td className="px-6 py-4">
                      <div className={cn(
                        "flex items-center gap-1 font-medium",
                        p.growth >= 0 ? "text-emerald-600" : "text-rose-600"
                      )}>
                        {p.growth >= 0 ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                        {Math.abs(p.growth).toFixed(1)}%
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {p.isTrending ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-bold uppercase">
                          <TrendingUp size={12} /> Hot Trend
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gray-100 text-gray-500 text-xs font-medium uppercase">
                          Ổn định
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-lg mb-4">Cảnh báo tồn kho</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3 bg-rose-50 rounded-xl border border-rose-100">
                <AlertCircle className="text-rose-600 shrink-0 mt-0.5" size={18} />
                <div>
                  <p className="text-sm font-bold text-rose-900">Sắp hết hàng</p>
                  <p className="text-xs text-rose-700">Sản phẩm A chỉ còn đủ bán trong 2 ngày tới dựa trên trend hiện tại.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                <CheckCircle2 className="text-emerald-600 shrink-0 mt-0.5" size={18} />
                <div>
                  <p className="text-sm font-bold text-emerald-900">Kế hoạch SX khớp</p>
                  <p className="text-xs text-emerald-700">Kế hoạch sản xuất tuần tới đã bao phủ 95% forecast.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-indigo-900 p-6 rounded-2xl text-white shadow-lg relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="font-bold text-lg mb-2">Gợi ý từ AI</h3>
              <p className="text-sm opacity-80 leading-relaxed">
                Dựa trên dữ liệu 3 ngày qua, kênh Ecom đang có sức mua tăng đột biến 25%. Đề xuất chuyển 15% tồn kho từ kênh MT sang Ecom để tối ưu doanh thu.
              </p>
              <button className="mt-4 text-xs font-bold uppercase tracking-wider bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors">
                Xem chi tiết
              </button>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-10">
              <TrendingUp size={120} />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
