import React from 'react';
import { motion } from 'motion/react';
import { Upload, Download } from 'lucide-react';
import { cn } from '../lib/utils';

interface ExcelUploadProps {
  uploadType: 'data' | 'bom';
  setUploadType: (type: 'data' | 'bom') => void;
  onUploadClick: () => void;
}

export function ExcelUpload({ uploadType, setUploadType, onUploadClick }: ExcelUploadProps) {
  return (
    <motion.div 
      key="upload"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="max-w-4xl mx-auto space-y-6 w-full"
    >
      <div className="flex bg-white p-1 rounded-2xl border border-gray-100 shadow-sm w-fit mx-auto">
        <button 
          onClick={() => setUploadType('data')}
          className={cn(
            "px-6 py-2 rounded-xl text-sm font-bold transition-all",
            uploadType === 'data' ? "bg-indigo-600 text-white shadow-md" : "text-gray-500 hover:bg-gray-50"
          )}
        >
          Dữ liệu Bán hàng / Forecast
        </button>
        <button 
          onClick={() => setUploadType('bom')}
          className={cn(
            "px-6 py-2 rounded-xl text-sm font-bold transition-all",
            uploadType === 'bom' ? "bg-indigo-600 text-white shadow-md" : "text-gray-500 hover:bg-gray-50"
          )}
        >
          Bom nguyên vật liệu
        </button>
      </div>

      <div className="bg-white p-8 rounded-3xl border-2 border-dashed border-gray-200 text-center">
        <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <Upload className="text-indigo-600" size={32} />
        </div>
        <h3 className="text-xl font-bold mb-2">
          Tải lên {uploadType === 'data' ? 'Dữ liệu Excel' : 'Bom nguyên vật liệu'}
        </h3>
        <p className="text-gray-500 mb-8 max-w-sm mx-auto">
          {uploadType === 'data' 
            ? 'Chọn file Excel (.xlsx) chứa dữ liệu bán hàng, forecast và kế hoạch sản xuất.'
            : 'Chọn file Excel (.xlsx) chứa định mức nguyên vật liệu cho từng sản phẩm.'}
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 text-left">
          <div className="p-4 bg-gray-50 rounded-2xl">
            <p className="text-xs font-bold text-gray-400 uppercase mb-2">Cấu trúc cột yêu cầu</p>
            <ul className="text-sm space-y-1 text-gray-600">
              {uploadType === 'data' ? (
                <>
                  <li>• Tên sản phẩm</li>
                  <li>• Mã nhà máy</li>
                  <li>• Số lượng</li>
                  <li>• Kênh / Phòng ban</li>
                  <li>• Loại dữ liệu</li>
                  <li>• Nhãn (Tùy chọn)</li>
                </>
              ) : (
                <>
                  <li>• Tên sản phẩm</li>
                  <li>• Nhãn</li>
                  <li>• Nguyên Vật Liệu 1 (Số lượng)</li>
                  <li>• Nguyên Vật Liệu 2 (Số lượng)</li>
                  <li>• ...</li>
                </>
              )}
            </ul>
          </div>
          <div className="p-4 bg-gray-50 rounded-2xl">
            <p className="text-xs font-bold text-gray-400 uppercase mb-2">Lưu ý</p>
            <p className="text-sm text-gray-600 leading-relaxed">
              {uploadType === 'data' 
                ? 'Dữ liệu sẽ được cộng dồn vào hệ thống hiện tại. Đảm bảo định dạng ngày tháng đúng chuẩn.'
                : 'Tên cột nguyên vật liệu sẽ được dùng làm tên hiển thị. Giá trị trong cột là định mức cho 1 đơn vị sản phẩm.'}
            </p>
          </div>
        </div>

        <button 
          onClick={onUploadClick}
          className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
        >
          Chọn file {uploadType === 'data' ? 'Dữ liệu' : 'BOM'} từ máy tính
        </button>
        
        <button className="mt-4 text-indigo-600 font-medium flex items-center gap-2 mx-auto hover:underline">
          <Download size={16} />
          Tải file mẫu {uploadType === 'data' ? 'Dữ liệu' : 'BOM'} (.xlsx)
        </button>
      </div>
    </motion.div>
  );
}
