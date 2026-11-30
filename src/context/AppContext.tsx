import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { arrayMove } from '@dnd-kit/sortable';
import initialCars from '../data/data.json';
import type { CarItem, DemoUser, ToastMessage, UserRole } from '../types';
import { AppContext, DEMO_ACCOUNTS, type CarFormPayload } from './appContextDef';

const CARS_STORAGE_KEY = 'garagiadinh_cars_v1';
const AUTH_STORAGE_KEY = 'garagiadinh_auth_v1';

function loadInitialCars(): CarItem[] {
  try {
    const raw = localStorage.getItem(CARS_STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as CarItem[];
      }
    }
  } catch {
    // Ignore corrupted storage and fall back to bundled data.json.
  }
  return initialCars as CarItem[];
}

function loadInitialUser(): DemoUser | null {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as DemoUser;
    }
  } catch {
    // Ignore storage parse failure.
  }
  return null;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [cars, setCars] = useState<CarItem[]>(loadInitialCars);
  const [currentUser, setCurrentUser] = useState<DemoUser | null>(loadInitialUser);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [zoneFilter, setZoneFilter] = useState<'all' | 'city' | 'family' | 'electric'>('all');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [formModalCarId, setFormModalCarId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CARS_STORAGE_KEY, JSON.stringify(cars));
    } catch {
      // Storage quota/privacy mode ignored.
    }
  }, [cars]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback((message: string, kind: ToastMessage['kind'] = 'default') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, kind }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  }, []);

  const persistUser = useCallback((user: DemoUser | null) => {
    setCurrentUser(user);
    try {
      if (user) {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch {
      // Storage disabled.
    }
  }, []);

  const loginWithCredentials = useCallback(
    (email: string, password: string): string | null => {
      const normalized = email.trim().toLowerCase();
      const matched = DEMO_ACCOUNTS.find(
        (acc) => acc.email.toLowerCase() === normalized && acc.password === password,
      );
      if (!matched) {
        return 'Email hoặc mật khẩu chưa đúng. Bạn có thể bấm "Vào ngay" ở tài khoản dùng thử bên dưới.';
      }
      const user: DemoUser = {
        id: matched.id,
        name: matched.name,
        email: matched.email,
        role: matched.role,
        roleLabel: matched.roleLabel,
      };
      persistUser(user);
      setAuthModalOpen(false);
      showToast(`Đã đăng nhập: ${user.name} (${user.roleLabel})`);
      return null;
    },
    [persistUser, showToast],
  );

  const quickLogin = useCallback(
    (role: UserRole) => {
      const matched = DEMO_ACCOUNTS.find((acc) => acc.role === role);
      if (!matched) return;
      const user: DemoUser = {
        id: matched.id,
        name: matched.name,
        email: matched.email,
        role: matched.role,
        roleLabel: matched.roleLabel,
      };
      persistUser(user);
      setAuthModalOpen(false);
      showToast(`Đã chuyển sang ${user.roleLabel}: ${user.name}`);
    },
    [persistUser, showToast],
  );

  const logout = useCallback(() => {
    persistUser(null);
    showToast('Đã đăng xuất tài khoản');
  }, [persistUser, showToast]);

  const isOwner = currentUser?.role === 'owner';

  const openFormModal = useCallback(
    (carId?: string) => {
      if (!isOwner) {
        setAuthModalOpen(true);
        showToast('Vui lòng đăng nhập Chủ gara để thêm hoặc chỉnh sửa xe');
        return;
      }
      setFormModalCarId(carId ?? null);
      setFormModalOpen(true);
    },
    [isOwner, showToast],
  );

  const closeFormModal = useCallback(() => {
    setFormModalOpen(false);
    setFormModalCarId(null);
  }, []);

  const addCar = useCallback(
    (payload: CarFormPayload) => {
      const id = `car-${Date.now().toString().slice(-4)}`;
      const newCar: CarItem = {
        id,
        ...payload,
        image: payload.image || '/images/cars/car-01.jpg',
      };
      setCars((prev) => [newCar, ...prev]);
      showToast(`Đã thêm xe mới "${newCar.name}"`);
    },
    [showToast],
  );

  const updateCar = useCallback(
    (id: string, payload: CarFormPayload) => {
      setCars((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...payload } : item)),
      );
      showToast(`Đã cập nhật "${payload.name}"`);
    },
    [showToast],
  );

  const deleteCar = useCallback(
    (id: string) => {
      if (!isOwner) return;
      const target = cars.find((c) => c.id === id);
      setCars((prev) => prev.filter((item) => item.id !== id));
      if (target) {
        showToast(`Đã xóa "${target.name}" khỏi danh sách`);
      }
    },
    [cars, isOwner, showToast],
  );

  const reorderCars = useCallback(
    (activeId: string, overId: string) => {
      if (!isOwner || activeId === overId) return;
      setCars((prev) => {
        const oldIndex = prev.findIndex((item) => item.id === activeId);
        const newIndex = prev.findIndex((item) => item.id === overId);
        if (oldIndex === -1 || newIndex === -1) return prev;
        const moved = prev[oldIndex];
        showToast(`Đã chuyển "${moved.name}" sang vị trí #${newIndex + 1}`);
        return arrayMove(prev, oldIndex, newIndex);
      });
    },
    [isOwner, showToast],
  );

  const toggleRentStatus = useCallback(
    (id: string) => {
      if (!currentUser) {
        setAuthModalOpen(true);
        showToast('Vui lòng đăng nhập để đặt giữ xe');
        return;
      }
      const target = cars.find((c) => c.id === id);
      if (!target) return;

      if (target.status === 'available') {
        setCars((prev) =>
          prev.map((item) =>
            item.id === id
              ? { ...item, status: 'rented', rentedBy: currentUser.id }
              : item,
          ),
        );
        showToast(`Đã xác nhận giữ xe "${target.name}" cho ${currentUser.name}`);
      } else if (isOwner || target.rentedBy === currentUser.id) {
        setCars((prev) =>
          prev.map((item) =>
            item.id === id
              ? { ...item, status: 'available', rentedBy: undefined }
              : item,
          ),
        );
        showToast(`Xe "${target.name}" đã sẵn sàng trở lại`);
      } else {
        showToast('Xe đang được khách khác giữ, chỉ Chủ gara mới có thể cập nhật', 'error');
      }
    },
    [cars, currentUser, isOwner, showToast],
  );

  const resetCars = useCallback(() => {
    setCars(initialCars as CarItem[]);
    showToast('Đã khôi phục 20 đầu xe ban đầu');
  }, [showToast]);

  return (
    <AppContext.Provider
      value={{
        cars,
        currentUser,
        isOwner,
        toasts,
        searchQuery,
        setSearchQuery,
        zoneFilter,
        setZoneFilter,
        authModalOpen,
        openAuthModal: () => setAuthModalOpen(true),
        closeAuthModal: () => setAuthModalOpen(false),
        formModalCarId,
        formModalOpen,
        openFormModal,
        closeFormModal,
        loginWithCredentials,
        quickLogin,
        logout,
        addCar,
        updateCar,
        deleteCar,
        reorderCars,
        toggleRentStatus,
        resetCars,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
