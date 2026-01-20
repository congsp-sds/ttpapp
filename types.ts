
export interface Product {
  ProductID: number;
  MaBo: string; // Mã Thành Phẩm Bộ
  MaCai: string; // Mã Thành Phẩm Cái
  TenHang: string;
  MoTa: string;
  NgayTao: string;
  ImageURL?: string;
}

export interface Color {
  ID: number;
  MaMau: string;
  TenMau: string;
  HexCode: string;
}

export interface LSX {
  LsxID: number;
  MaBo: string;
  MaLsxGc: string;
  MaCai: string;
  ColorID: string; // Mã màu
  SlgBo: number;
  SlgCai: number;
  Tkdh?: string; // Tài khoản đơn hàng
}

export interface Supplier {
  SupplierID: number;
  TenNCC: string;
  LoaiNCC: string;
}

export interface ReportItem {
  MaCai: string;
  TenHang: string;
  MaBo: string;
  MaLsxGc: string;
  Tkdh?: string; // Thêm TKDH
  TenNCC: string;
  SlgBo: number;
  SlgCai: number;
  SlgGc: number;
  SlgNhap: number;
  Ngay: string;
  LoaiChungTu: string;
}

export enum AppTab {
  DASHBOARD = 'DASHBOARD',
  LOOKUP = 'LOOKUP',
  ENTRY = 'ENTRY',
  REPORT = 'REPORT',
  PRODUCT_LIST = 'PRODUCT_LIST',
  COLOR_LIST = 'COLOR_LIST',
  ACCOUNTS = 'ACCOUNTS'
}

export type UserRole = 'ADMIN' | 'DATA_ENTRY' | 'WAREHOUSE';

export interface User {
  id: number;
  name: string;
  role: UserRole;
  avatar: string;
  username: string;
  password?: string;
}
