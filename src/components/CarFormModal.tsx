import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useApp } from '../context/useApp';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';
import type { CarItem } from '../types';

export function CarFormModal() {
  const {
    cars,
    formModalOpen,
    formModalCarId,
    closeFormModal,
    addCar,
    updateCar,
  } = useApp();

  const dialogRef = useRef<HTMLDivElement>(null);
  useModalFocusTrap(formModalOpen, dialogRef, closeFormModal);

  const editingCar = formModalCarId
    ? cars.find((item) => item.id === formModalCarId)
    : undefined;

  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [type, setType] = useState<CarItem['type']>('Sedan');
  const [price, setPrice] = useState('850000');
  const [seats, setSeats] = useState('5');
  const [transmission, setTransmission] = useState<CarItem['transmission']>('Tự động');
  const [fuel, setFuel] = useState<CarItem['fuel']>('Xăng');
  const [location, setLocation] = useState('');
  const [plate, setPlate] = useState('');
  const [status, setStatus] = useState<CarItem['status']>('available');
  const [image, setImage] = useState('/images/cars/car-01.jpg');
  const [desc, setDesc] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!formModalOpen) return;
    setError('');
    if (editingCar) {
      setName(editingCar.name);
      setBrand(editingCar.brand);
      setType(editingCar.type);
      setPrice(String(editingCar.price));
      setSeats(String(editingCar.seats));
      setTransmission(editingCar.transmission);
      setFuel(editingCar.fuel);
      setLocation(editingCar.location);
      setPlate(editingCar.plate);
      setStatus(editingCar.status);
      setImage(editingCar.image);
      setDesc(editingCar.desc);
    } else {
      setName('');
      setBrand('');
      setType('Sedan');
      setPrice('850000');
      setSeats('5');
      setTransmission('Tự động');
      setFuel('Xăng');
      setLocation('');
      setPlate('51K-688.12');
      setStatus('available');
      setImage('/images/cars/car-01.jpg');
      setDesc('');
    }
  }, [formModalOpen, editingCar]);

  if (!formModalOpen) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const parsedPrice = Number(price);
    if (!name.trim() || !brand.trim() || !location.trim()) {
      setError('Vui lòng nhập đầy đủ tên xe, hãng xe và điểm giao xe.');
      return;
    }
    if (!Number.isFinite(parsedPrice) || parsedPrice < 200000) {
      setError('Giá thuê hợp lệ tối thiểu từ 200.000 ₫/ngày.');
      return;
    }

    const payload = {
      name: name.trim(),
      brand: brand.trim(),
      type,
      price: parsedPrice,
      seats: Number(seats),
      transmission,
      fuel,
      location: location.trim(),
      plate: plate.trim() || '51K-MỚI',
      status,
      image: image.trim() || '/images/cars/car-01.jpg',
      desc: desc.trim() || 'Xe bảo dưỡng định kỳ, nội thất sạch sẽ, giao nhận tận nơi.',
    };

    if (editingCar) {
      updateCar(editingCar.id, payload);
    } else {
      addCar(payload);
    }
    closeFormModal();
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#1c211b88] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="car-modal-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closeFormModal();
      }}
    >
      <div
        ref={dialogRef}
        className="max-h-[calc(100dvh-32px)] w-[min(560px,100%)] overflow-y-auto rounded-[5px] border border-line bg-paper text-ink shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <h2 id="car-modal-title" className="text-lg font-semibold">
            {editingCar ? 'Chỉnh sửa thông tin xe' : 'Đăng xe cho thuê mới'}
          </h2>
          <button
            type="button"
            onClick={closeFormModal}
            aria-label="Đóng hộp thoại xe"
            className="grid h-9 w-9 place-items-center rounded text-mutedInk hover:bg-softPaper hover:text-ink"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-3.5 p-5 text-[13px]">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <label className="grid gap-1.5 text-xs font-semibold">
              Tên xe *
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="VD: Toyota Vios G 2024"
                className="min-h-[40px] rounded-[3px] border border-[#cdd1c7] bg-white px-2.5 py-2 text-[13px] font-normal"
              />
            </label>
            <label className="grid gap-1.5 text-xs font-semibold">
              Hãng xe *
              <input
                type="text"
                required
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder="VD: Toyota"
                className="min-h-[40px] rounded-[3px] border border-[#cdd1c7] bg-white px-2.5 py-2 text-[13px] font-normal"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <label className="grid gap-1.5 text-xs font-semibold">
              Dòng xe
              <select
                value={type}
                onChange={(e) => setType(e.target.value as CarItem['type'])}
                className="min-h-[40px] rounded-[3px] border border-[#cdd1c7] bg-white px-2.5 py-2 text-[13px] font-normal"
              >
                <option value="Sedan">Sedan</option>
                <option value="SUV">SUV</option>
                <option value="MPV">MPV</option>
                <option value="Xe điện">Xe điện</option>
                <option value="Bán tải">Bán tải</option>
              </select>
            </label>
            <label className="grid gap-1.5 text-xs font-semibold">
              Giá thuê / ngày (VND) *
              <input
                type="number"
                required
                min={200000}
                step={50000}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="min-h-[40px] rounded-[3px] border border-[#cdd1c7] bg-white px-2.5 py-2 text-[13px] font-normal"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <label className="grid gap-1.5 text-xs font-semibold">
              Số chỗ
              <select
                value={seats}
                onChange={(e) => setSeats(e.target.value)}
                className="min-h-[40px] rounded-[3px] border border-[#cdd1c7] bg-white px-2.5 py-2 text-[13px] font-normal"
              >
                <option value="4">4 chỗ</option>
                <option value="5">5 chỗ</option>
                <option value="7">7 chỗ</option>
              </select>
            </label>
            <label className="grid gap-1.5 text-xs font-semibold">
              Hộp số
              <select
                value={transmission}
                onChange={(e) =>
                  setTransmission(e.target.value as CarItem['transmission'])
                }
                className="min-h-[40px] rounded-[3px] border border-[#cdd1c7] bg-white px-2.5 py-2 text-[13px] font-normal"
              >
                <option value="Tự động">Tự động</option>
                <option value="Số sàn">Số sàn</option>
              </select>
            </label>
            <label className="grid gap-1.5 text-xs font-semibold">
              Nhiên liệu
              <select
                value={fuel}
                onChange={(e) => setFuel(e.target.value as CarItem['fuel'])}
                className="min-h-[40px] rounded-[3px] border border-[#cdd1c7] bg-white px-2.5 py-2 text-[13px] font-normal"
              >
                <option value="Xăng">Xăng</option>
                <option value="Dầu">Dầu</option>
                <option value="Điện">Điện</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <label className="grid gap-1.5 text-xs font-semibold">
              Địa điểm giao xe *
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="VD: Quận 1, TP.HCM"
                className="min-h-[40px] rounded-[3px] border border-[#cdd1c7] bg-white px-2.5 py-2 text-[13px] font-normal"
              />
            </label>
            <label className="grid gap-1.5 text-xs font-semibold">
              Biển số &amp; Trạng thái
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={plate}
                  onChange={(e) => setPlate(e.target.value)}
                  placeholder="51K-102.34"
                  aria-label="Biển kiểm soát"
                  className="min-h-[40px] rounded-[3px] border border-[#cdd1c7] bg-white px-2 py-2 text-[13px] font-normal"
                />
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as CarItem['status'])}
                  aria-label="Trạng thái xe"
                  className="min-h-[40px] rounded-[3px] border border-[#cdd1c7] bg-white px-2 py-2 text-[13px] font-normal"
                >
                  <option value="available">Sẵn sàng</option>
                  <option value="rented">Đang thuê</option>
                </select>
              </div>
            </label>
          </div>

          <label className="grid gap-1.5 text-xs font-semibold">
            Mô tả chi tiết
            <textarea
              rows={3}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Tình trạng xe, chính sách giao nhận, phụ kiện kèm theo..."
              className="rounded-[3px] border border-[#cdd1c7] bg-white p-2.5 text-[13px] font-normal"
            />
          </label>

          {error && <p className="text-xs font-medium text-red-700">{error}</p>}

          <div className="mt-2 flex justify-end gap-2.5 border-t border-line pt-3">
            <button
              type="button"
              onClick={closeFormModal}
              className="min-h-[40px] rounded-[4px] border border-ink px-4 text-[13px] font-semibold text-ink hover:bg-softPaper"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="min-h-[40px] rounded-[4px] border border-emeraldDeep bg-emeraldDeep px-5 text-[13px] font-semibold text-white hover:bg-[#064e3b]"
            >
              Lưu thông tin
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
