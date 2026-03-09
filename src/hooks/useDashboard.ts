import React, { useState, useMemo, useCallback } from 'react';
import { format, subDays, parseISO } from 'date-fns';
import * as XLSX from 'xlsx';
import { 
  Channel, DataType, SalesData, ProductBOM, User, UserRole, BOMItem 
} from '../types';
import { MOCK_DATA, INITIAL_BOM } from '../constants';

export function useDashboard(user: User | null) {
  const [data, setData] = useState<SalesData[]>(MOCK_DATA);
  const [bomData, setBomData] = useState<ProductBOM[]>(INITIAL_BOM);
  const [filterChannel, setFilterChannel] = useState<string>('all');
  const [filterLabel, setFilterLabel] = useState<string>('all');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [avgDays, setAvgDays] = useState<number>(3);
  const [bomQuantity, setBomQuantity] = useState<number>(100);
  const [selectedBomProduct, setSelectedBomProduct] = useState<string>(INITIAL_BOM[0].productName);

  const filteredData = useMemo(() => {
    return data.filter(d => {
      const matchChannel = filterChannel === 'all' || d.channel === filterChannel;
      const matchLabel = filterLabel === 'all' || d.label === filterLabel;
      const matchDate = (!startDate || d.date >= startDate) && (!endDate || d.date <= endDate);
      return matchChannel && matchLabel && matchDate;
    });
  }, [data, filterChannel, filterLabel, startDate, endDate]);

  const channels = useMemo(() => ['all', ...Array.from(new Set(data.map(d => d.channel)))], [data]);
  const labels = useMemo(() => ['all', ...Array.from(new Set(data.filter(d => d.label).map(d => d.label as string)))], [data]);

  const stats = useMemo(() => {
    const totalSales = filteredData.filter(d => d.type === DataType.SALES).reduce((acc, curr) => acc + curr.quantity, 0);
    const totalForecast = filteredData.filter(d => d.type === DataType.FORECAST).reduce((acc, curr) => acc + curr.quantity, 0);
    const totalProduction = filteredData.filter(d => d.type === DataType.PRODUCTION_PLAN).reduce((acc, curr) => acc + curr.quantity, 0);
    const totalInventory = filteredData.filter(d => d.type === DataType.INVENTORY).reduce((acc, curr) => acc + curr.quantity, 0);

    return {
      totalSales,
      totalForecast,
      totalProduction,
      totalInventory,
      salesVsForecast: totalForecast > 0 ? (totalSales / totalForecast) * 100 : 0,
      productionVsForecast: totalForecast > 0 ? (totalProduction / totalForecast) * 100 : 0,
    };
  }, [filteredData]);

  const chartData = useMemo(() => {
    const dates = Array.from(new Set(filteredData.map(d => d.date))).sort();
    return dates.map((date) => {
      const dayData = filteredData.filter(d => d.date === date);
      return {
        date: format(parseISO(date as string), 'dd/MM'),
        sales: dayData.filter(d => d.type === DataType.SALES).reduce((acc, curr) => acc + curr.quantity, 0),
        forecast: dayData.filter(d => d.type === DataType.FORECAST).reduce((acc, curr) => acc + curr.quantity, 0),
        production: dayData.filter(d => d.type === DataType.PRODUCTION_PLAN).reduce((acc, curr) => acc + curr.quantity, 0),
      };
    });
  }, [filteredData]);

  const trendingProducts = useMemo(() => {
    const products = Array.from(new Set(filteredData.map(d => d.productName)));
    const today = new Date();
    
    return products.map(name => {
      const productSales = filteredData.filter(d => d.productName === name && d.type === DataType.SALES);
      const latestDate = productSales.length > 0 ? productSales.sort((a, b) => b.date.localeCompare(a.date))[0].date : null;
      const currentSales = productSales.filter(d => d.date === latestDate).reduce((acc, curr) => acc + curr.quantity, 0);
      
      const pastDatesLimit = subDays(parseISO(latestDate || format(today, 'yyyy-MM-dd')), avgDays);
      const pastSales = productSales.filter(d => {
        const dDate = parseISO(d.date);
        return dDate >= pastDatesLimit && d.date !== latestDate;
      });
      
      const avgSales = pastSales.length > 0 ? pastSales.reduce((acc, curr) => acc + curr.quantity, 0) / avgDays : currentSales;
      const growth = avgSales > 0 ? ((currentSales - avgSales) / avgSales) * 100 : 0;

      return {
        productName: name,
        currentSales,
        avgSales,
        growth,
        isTrending: growth > 20
      };
    }).sort((a, b) => b.growth - a.growth);
  }, [filteredData, avgDays]);

  const channelDistribution = useMemo(() => {
    const ecomSales = filteredData.filter(d => d.channel === Channel.ECOM && d.type === DataType.SALES).reduce((acc, curr) => acc + curr.quantity, 0);
    const mtSales = filteredData.filter(d => d.channel === Channel.MT && d.type === DataType.SALES).reduce((acc, curr) => acc + curr.quantity, 0);
    return [
      { name: 'Ecom', value: ecomSales, color: '#10b981' },
      { name: 'MT', value: mtSales, color: '#3b82f6' }
    ];
  }, [filteredData]);

  const handleFileUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>, uploadType: 'data' | 'bom', onSuccess: () => void) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const bstr = evt.target?.result;
      const wb = XLSX.read(bstr, { type: 'binary' });
      const wsname = wb.SheetNames[0];
      const ws = wb.Sheets[wsname];
      const jsonData = XLSX.utils.sheet_to_json(ws) as any[];

      if (uploadType === 'data') {
        const formattedData: SalesData[] = jsonData.map((row, index) => ({
          id: `upload-${Date.now()}-${index}`,
          date: row['Ngày'] || format(new Date(), 'yyyy-MM-dd'),
          productName: row['Tên sản phẩm'] || 'N/A',
          factoryCode: row['Mã nhà máy'] || 'N/A',
          quantity: Number(row['Số lượng']) || 0,
          channel: row['Kênh'] || row['Phòng ban'] || 'N/A',
          type: row['Loại dữ liệu'] as DataType || DataType.SALES,
          label: row['Nhãn'] || '',
          category: row['Phân loại'] || '',
        }));

        const filteredUpload = formattedData.filter(d => {
          if (user?.role === UserRole.ADMIN) return true;
          if (user?.role === UserRole.ECOM && d.channel === Channel.ECOM) return true;
          if (user?.role === UserRole.MT && d.channel === Channel.MT) return true;
          if (user?.role === UserRole.PLANNING && d.channel === Channel.PLANNING) return true;
          return false;
        });

        if (filteredUpload.length < formattedData.length && user?.role !== UserRole.ADMIN) {
          alert(`Bạn chỉ có quyền nhập dữ liệu cho kênh ${user?.displayName}. Một số dòng dữ liệu không hợp lệ đã bị loại bỏ.`);
        }

        if (filteredUpload.length === 0) {
          alert("Không có dữ liệu hợp lệ để tải lên dựa trên quyền hạn của bạn.");
          return;
        }

        setData(prev => [...prev, ...filteredUpload]);
        onSuccess();
      } else {
        if (user?.role !== UserRole.ADMIN) {
          alert("Chỉ quản trị viên mới có quyền cập nhật BOM nguyên vật liệu.");
          return;
        }
        const newBoms: ProductBOM[] = jsonData.map((row) => {
          const productName = row['Tên sản phẩm'] || row['Sản phẩm'] || 'N/A';
          const items: BOMItem[] = [];
          
          Object.keys(row).forEach(key => {
            if (key.toLowerCase().includes('nguyên vật liệu') || key.toLowerCase().includes('nvl')) {
              const val = row[key];
              if (val && !isNaN(Number(val))) {
                items.push({
                  materialName: key,
                  quantityPerUnit: Number(val),
                  unit: key.toLowerCase().includes('kg') ? 'kg' : 'pcs'
                });
              }
            }
          });

          return { productName, items };
        });

        setBomData(prev => {
          const updated = [...prev];
          newBoms.forEach(newBom => {
            const idx = updated.findIndex(b => b.productName === newBom.productName);
            if (idx >= 0) {
              updated[idx] = newBom;
            } else {
              updated.push(newBom);
            }
          });
          return updated;
        });
        setSelectedBomProduct(newBoms[0]?.productName || selectedBomProduct);
        onSuccess();
      }
    };
    reader.readAsBinaryString(file);
    if (e.target) e.target.value = '';
  }, [user, selectedBomProduct]);

  const clearFilters = useCallback(() => {
    setFilterChannel('all');
    setFilterLabel('all');
    setStartDate('');
    setEndDate('');
  }, []);

  return {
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
    filteredData,
    channels,
    labels,
    stats,
    chartData,
    trendingProducts,
    channelDistribution,
    handleFileUpload,
    clearFilters
  };
}
