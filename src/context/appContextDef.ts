import { createContext } from 'react';
import type { CarItem, DemoUser, ToastMessage, UserRole } from '../types';

export interface CarFormPayload {
  name: string;
  brand: string;
  type: CarItem['type'];
  price: number;
  seats: number;
  transmission: CarItem['transmission'];
  fuel: CarItem['fuel'];
  location: string;
  plate: string;
  status: CarItem['status'];
  image: string;
  desc: string;
}

export interface AppContextValue {
  cars: CarItem[];
  currentUser: DemoUser | null;
  isOwner: boolean;
  toasts: ToastMessage[];
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  zoneFilter: 'all' | 'city' | 'family' | 'electric';
  setZoneFilter: (zone: 'all' | 'city' | 'family' | 'electric') => void;
  authModalOpen: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  formModalCarId: string | null;
  formModalOpen: boolean;
  openFormModal: (carId?: string) => void;
  closeFormModal: () => void;
  loginWithCredentials: (email: string, password: string) => string | null;
  quickLogin: (role: UserRole) => void;
  logout: () => void;
  addCar: (payload: CarFormPayload) => void;
  updateCar: (id: string, payload: CarFormPayload) => void;
  deleteCar: (id: string) => void;
  reorderCars: (activeId: string, overId: string) => void;
  toggleRentStatus: (id: string) => void;
  resetCars: () => void;
  showToast: (message: string, kind?: ToastMessage['kind']) => void;
  dismissToast: (id: string) => void;
}

export interface MockCredential extends DemoUser {
  password: string;
}

export const DEMO_ACCOUNTS: readonly MockCredential[] = [
  {
    id: 'u-owner',
    name: 'Anh Tuấn',
    email: 'chugara@garagiadinh.vn',
    password: '123456',
    role: 'owner',
    roleLabel: 'Chủ gara',
  },
  {
    id: 'u-customer',
    name: 'Minh Anh',
    email: 'khachthue@gmail.com',
    password: '123456',
    role: 'customer',
    roleLabel: 'Khách thuê',
  },
];

export const AppContext = createContext<AppContextValue | null>(null);
