import React from 'react';
import { motion } from 'motion/react';
import { Calculator, Layers, AlertCircle } from 'lucide-react';
import { ProductBOM } from '../types';

interface BOMCalculationProps {
  bomData: ProductBOM[];
  selectedBomProduct: string;
  setSelectedBomProduct: (product: string) => void;
  bomQuantity: number;
  setBomQuantity: (quantity: number) => void;
}

export function BOMCalculation({ 
  bomData, 
  selectedBomProduct, 
  setSelectedBomProduct, 
  bomQuantity, 
  setBomQuantity 
}: BOMCalculationProps) {
  return (
    <motion.div 
      key="bom"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className="space-y-6 w-full"
    >
      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center gap-6 mb-8">
          <div className="flex-1">
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Chọn sản phẩm</label>
            <select 
              value={selectedBomProduct}
              onChange={(e) => setSelectedBomProduct(e.target.value)}
              className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-lg font-medium focus:ring-2 focus:ring-indigo-500 transition-all"
            >
              {bomData.map(bom => <option key={bom.productName} value={bom.productName}>{bom.productName}</option>)}
            </select>
          </div>
          <div className="w-full md:w-48">
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Số lượng sản phẩm</label>
            <div className="relative">
              <input 
                type="number"
                min="1"
                value={bomQuantity}
                onChange={(e) => setBomQuantity(Number(e.target.value))}
                className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-lg font-bold focus:ring-2 focus:ring-indigo-500 transition-all pr-12"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">pcs</span>
            </div>
          </div>
          <div className="flex items-end">
            <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
              <Calculator size={24} />
            </div>
          </div>
        </div>

        <div className="border-t border-gray-50 pt-8">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <Layers size={20} className="text-indigo-600" />
            Danh sách nguyên vật liệu cần thiết
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {bomData.find(b => b.productName === selectedBomProduct)?.items.map((item, idx) => (
              <div key={idx} className="bg-gray-50 p-5 rounded-2xl border border-gray-100 hover:border-indigo-200 transition-colors">
                <p className="text-sm text-gray-500 font-medium mb-1">{item.materialName}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-indigo-600">
                    {(item.quantityPerUnit * bomQuantity).toLocaleString()}
                  </span>
                  <span className="text-sm font-bold text-gray-400 uppercase">{item.unit}</span>
                </div>
                <p className="text-[10px] text-gray-400 mt-2 italic">
                  Định mức: {item.quantityPerUnit} {item.unit} / sản phẩm
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100 flex items-start gap-4">
        <AlertCircle className="text-amber-600 shrink-0 mt-0.5" size={20} />
        <div>
          <p className="text-sm font-bold text-amber-900">Lưu ý về tồn kho nguyên vật liệu</p>
          <p className="text-xs text-amber-700 leading-relaxed mt-1">
            Hệ thống đang tính toán dựa trên định mức BOM tiêu chuẩn. Vui lòng kiểm tra tồn kho thực tế của các nguyên vật liệu trên để đảm bảo kế hoạch sản xuất {bomQuantity} {selectedBomProduct} không bị gián đoạn.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
