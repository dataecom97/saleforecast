export enum Channel {
  ECOM = 'Ecom',
  MT = 'MT',
  PLANNING = 'Phòng Kế Hoạch'
}

export enum DataType {
  INVENTORY = 'Tồn kho thực tế',
  FORECAST = 'Số lượng Forecast',
  PRODUCTION_PLAN = 'Kế hoạch sản xuất',
  SALES = 'Số lượng bán hàng'
}

export interface SalesData {
  id: string;
  date: string;
  productName: string;
  factoryCode: string;
  quantity: number;
  channel: Channel | string;
  type: DataType;
  label?: string;
  category?: string;
}

export interface DashboardStats {
  totalSales: number;
  totalForecast: number;
  totalProduction: number;
  totalInventory: number;
  salesVsForecast: number;
  productionVsForecast: number;
}

export interface ProductTrend {
  productName: string;
  currentSales: number;
  avgSales: number;
  growth: number;
  isTrending: boolean;
}

export interface BOMItem {
  materialName: string;
  quantityPerUnit: number;
  unit: string;
}

export interface ProductBOM {
  productName: string;
  items: BOMItem[];
}

export enum UserRole {
  ADMIN = 'admin',
  ECOM = 'ecom',
  MT = 'mt',
  PLANNING = 'kehoach'
}

export interface User {
  username: string;
  role: UserRole;
  displayName: string;
}
