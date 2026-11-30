import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  rectSortingStrategy,
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable';
import { useMemo, useState } from 'react';
import { CarCard } from '../components/CarCard';
import { useApp } from '../context/useApp';

export function ListPage() {
  const {
    cars,
    isOwner,
    searchQuery,
    setSearchQuery,
    zoneFilter,
    setZoneFilter,
    reorderCars,
    resetCars,
  } = useApp();

  const [typeFilter, setTypeFilter] = useState('all');
  const [seatsFilter, setSeatsFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [maxPriceFilter, setMaxPriceFilter] = useState('all');

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const filteredCars = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return cars.filter((car) => {
      if (zoneFilter === 'city' && car.seats !== 5) return false;
      if (zoneFilter === 'family' && car.seats !== 7) return false;
      if (zoneFilter === 'electric' && car.type !== 'Xe điện') return false;

      const matchQ =
        !q ||
        car.name.toLowerCase().includes(q) ||
        car.brand.toLowerCase().includes(q) ||
        car.location.toLowerCase().includes(q);
      const matchT = typeFilter === 'all' || car.type === typeFilter;
      const matchSeats = seatsFilter === 'all' || String(car.seats) === seatsFilter;
      const matchS = statusFilter === 'all' || car.status === statusFilter;
      const matchP =
        maxPriceFilter === 'all' || car.price <= Number(maxPriceFilter);

      return matchQ && matchT && matchSeats && matchS && matchP;
    });
  }, [
    cars,
    searchQuery,
    zoneFilter,
    typeFilter,
    seatsFilter,
    statusFilter,
    maxPriceFilter,
  ]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      reorderCars(String(active.id), String(over.id));
    }
  };

  const clearFilters = () => {
    setSearchQuery('');
    setZoneFilter('all');
    setTypeFilter('all');
    setSeatsFilter('all');
    setStatusFilter('all');
    setMaxPriceFilter('all');
  };

  return (
    <>
      <section className="border-b border-line bg-sageBand py-9">
        <div className="mx-auto w-[min(1320px,calc(100%-32px))] sm:w-[min(1320px,calc(100%-64px))]">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-emeraldDeep">
            <span
              className="mr-2 inline-block h-[7px] w-[7px] rounded-full bg-emeraldBrand align-middle"
              aria-hidden="true"
            />
            TP. Hồ Chí Minh · Giao xe tận nơi
          </p>
          <h1 className="mt-3 font-serifBrand text-[clamp(32px,4vw,50px)] font-normal leading-[1.08] tracking-tight text-ink">
            Thuê xe tự lái, rõ giá từng ngày.
          </h1>
          <p className="mt-2.5 max-w-[64ch] text-sm text-[#3d453a]">
            Đa dạng xe đi phố 5 chỗ, xe điện và SUV 7 chỗ gia đình. Chủ gara có thể kéo trực tiếp từng xe để sắp xếp vị trí hiển thị.
          </p>
        </div>
      </section>

      <section className="mx-auto my-9 mb-[70px] grid w-[min(1320px,calc(100%-32px))] grid-cols-1 items-start gap-6 sm:w-[min(1320px,calc(100%-64px))] md:grid-cols-[200px_minmax(0,1fr)] md:gap-7 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-9">
        <aside
          className="grid grid-cols-2 gap-4 border-b border-line pb-5 md:grid-cols-1 md:border-b-0 md:border-r md:pb-0 md:pr-6"
          aria-label="Bộ lọc xe"
        >
          <label className="col-span-2 grid gap-1.5 text-xs font-semibold md:col-span-1">
            Dòng xe
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="min-h-[40px] w-full rounded-[3px] border border-[#cdd1c7] bg-white px-2.5 py-2 text-[13px] font-normal text-ink"
            >
              <option value="all">Tất cả dòng xe</option>
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="MPV">MPV</option>
              <option value="Xe điện">Xe điện</option>
              <option value="Bán tải">Bán tải</option>
            </select>
          </label>

          <label className="grid gap-1.5 text-xs font-semibold">
            Số chỗ ngồi
            <select
              value={seatsFilter}
              onChange={(e) => setSeatsFilter(e.target.value)}
              className="min-h-[40px] w-full rounded-[3px] border border-[#cdd1c7] bg-white px-2.5 py-2 text-[13px] font-normal text-ink"
            >
              <option value="all">Mọi số chỗ</option>
              <option value="5">5 chỗ</option>
              <option value="7">7 chỗ</option>
            </select>
          </label>

          <label className="grid gap-1.5 text-xs font-semibold">
            Tình trạng
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="min-h-[40px] w-full rounded-[3px] border border-[#cdd1c7] bg-white px-2.5 py-2 text-[13px] font-normal text-ink"
            >
              <option value="all">Tất cả</option>
              <option value="available">Sẵn sàng</option>
              <option value="rented">Đang thuê</option>
            </select>
          </label>

          <label className="col-span-2 grid gap-1.5 text-xs font-semibold md:col-span-1">
            Giá tối đa / ngày
            <select
              value={maxPriceFilter}
              onChange={(e) => setMaxPriceFilter(e.target.value)}
              className="min-h-[40px] w-full rounded-[3px] border border-[#cdd1c7] bg-white px-2.5 py-2 text-[13px] font-normal text-ink"
            >
              <option value="all">Không giới hạn</option>
              <option value="900000">Dưới 900.000 ₫</option>
              <option value="1300000">Dưới 1.300.000 ₫</option>
              <option value="1600000">Dưới 1.600.000 ₫</option>
            </select>
          </label>

          <div className="col-span-2 flex flex-wrap gap-3 md:col-span-1 md:grid md:gap-1.5">
            <button
              type="button"
              onClick={clearFilters}
              className="py-1 text-left text-xs text-mutedInk underline hover:text-ink"
            >
              Xóa bộ lọc
            </button>
            {isOwner && (
              <button
                type="button"
                onClick={resetCars}
                className="py-1 text-left text-xs text-mutedInk underline hover:text-ink"
              >
                Khôi phục danh sách gốc
              </button>
            )}
          </div>
        </aside>

        <div>
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-3">
            <p className="text-sm font-semibold text-ink">
              {filteredCars.length} xe phù hợp (tổng {cars.length} xe)
            </p>
            <span className="text-xs text-mutedInk">
              {isOwner
                ? 'Chế độ Chủ gara: kéo nút "Kéo sắp xếp" để đổi thứ tự'
                : 'Đăng nhập Chủ gara để quản lý hoặc sắp xếp danh sách xe'}
            </span>
          </div>

          {filteredCars.length === 0 ? (
            <div className="rounded-[3px] bg-softPaper px-6 py-12 text-center">
              <h2 className="mb-1.5 text-xl font-semibold text-ink">
                Chưa có xe phù hợp bộ lọc
              </h2>
              <p className="mb-4 text-[13px] text-mutedInk">
                Bạn thử xóa bớt điều kiện lọc để xem toàn bộ đầu xe hiện có.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="min-h-[40px] rounded-[4px] border border-ink px-4 text-[13px] font-semibold text-ink hover:bg-paper"
              >
                Xem lại tất cả xe
              </button>
            </div>
          ) : (
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={filteredCars.map((c) => c.id)}
                strategy={rectSortingStrategy}
              >
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-7 lg:grid-cols-3 lg:gap-x-5 lg:gap-y-8">
                  {filteredCars.map((car) => (
                    <CarCard key={car.id} car={car} />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          )}
        </div>
      </section>
    </>
  );
}
