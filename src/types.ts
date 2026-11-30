export type CarType = 'Sedan' | 'SUV' | 'MPV' | 'Xe điện' | 'Bán tải';
export type CarStatus = 'available' | 'rented';
export type TransmissionType = 'Tự động' | 'Số sàn';
export type FuelType = 'Xăng' | 'Dầu' | 'Điện' | 'Hybrid';
export type UserRole = 'owner' | 'customer';

export interface CarItem {
  id: string;
  name: string;
  brand: string;
  type: CarType;
  price: number;
  seats: number;
  transmission: TransmissionType;
  fuel: FuelType;
  location: string;
  plate: string;
  status: CarStatus;
  image: string;
  desc: string;
  rentedBy?: string;
}

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  roleLabel: string;
}

export interface ToastMessage {
  id: string;
  message: string;
  kind: 'default' | 'error';
}
