import { Channel, DataType, ProductBOM, SalesData, UserRole } from './types';

export const USERS = [
  { username: 'admin', password: 'admin123', role: UserRole.ADMIN, displayName: 'Quản trị viên' },
  { username: 'ecom', password: 'ecom123', role: UserRole.ECOM, displayName: 'Bộ phận Ecom' },
  { username: 'mt', password: 'mt123', role: UserRole.MT, displayName: 'Bộ phận MT' },
  { username: 'kehoach', password: 'kehoach123', role: UserRole.PLANNING, displayName: 'Phòng Kế hoạch' },
];

export const INITIAL_BOM: ProductBOM[] = [
  {
    productName: 'Sản phẩm A',
    items: [
      { materialName: 'Nguyên liệu 1', quantityPerUnit: 0.5, unit: 'kg' },
      { materialName: 'Nguyên liệu 2', quantityPerUnit: 2, unit: 'pcs' },
      { materialName: 'Bao bì loại 1', quantityPerUnit: 1, unit: 'pcs' },
    ]
  },
  {
    productName: 'Sản phẩm B',
    items: [
      { materialName: 'Nguyên liệu 3', quantityPerUnit: 1.2, unit: 'kg' },
      { materialName: 'Nguyên liệu 4', quantityPerUnit: 5, unit: 'pcs' },
      { materialName: 'Bao bì loại 2', quantityPerUnit: 1, unit: 'pcs' },
    ]
  }
];

export const MOCK_DATA: SalesData[] = [
  { id: '1', date: '2024-03-05', productName: 'Sản phẩm A', factoryCode: 'F01', quantity: 120, channel: Channel.ECOM, type: DataType.SALES },
  { id: '2', date: '2024-03-05', productName: 'Sản phẩm A', factoryCode: 'F01', quantity: 150, channel: Channel.MT, type: DataType.SALES },
  { id: '3', date: '2024-03-05', productName: 'Sản phẩm A', factoryCode: 'F01', quantity: 300, channel: Channel.PLANNING, type: DataType.FORECAST },
  { id: '4', date: '2024-03-05', productName: 'Sản phẩm A', factoryCode: 'F01', quantity: 280, channel: Channel.PLANNING, type: DataType.PRODUCTION_PLAN },
  { id: '5', date: '2024-03-06', productName: 'Sản phẩm A', factoryCode: 'F01', quantity: 130, channel: Channel.ECOM, type: DataType.SALES },
  { id: '6', date: '2024-03-06', productName: 'Sản phẩm A', factoryCode: 'F01', quantity: 160, channel: Channel.MT, type: DataType.SALES },
  { id: '7', date: '2024-03-07', productName: 'Sản phẩm A', factoryCode: 'F01', quantity: 140, channel: Channel.ECOM, type: DataType.SALES },
  { id: '8', date: '2024-03-07', productName: 'Sản phẩm A', factoryCode: 'F01', quantity: 170, channel: Channel.MT, type: DataType.SALES },
  { id: '9', date: '2024-03-08', productName: 'Sản phẩm A', factoryCode: 'F01', quantity: 200, channel: Channel.ECOM, type: DataType.SALES },
  { id: '10', date: '2024-03-08', productName: 'Sản phẩm A', factoryCode: 'F01', quantity: 250, channel: Channel.MT, type: DataType.SALES },
  { id: '11', date: '2024-03-08', productName: 'Sản phẩm B', factoryCode: 'F02', quantity: 500, channel: Channel.PLANNING, type: DataType.INVENTORY },
];
