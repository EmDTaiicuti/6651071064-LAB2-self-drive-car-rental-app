import { Link, useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/useApp';
import { formatCurrency } from '../utils';

export function DetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    cars,
    currentUser,
    isOwner,
    openFormModal,
    deleteCar,
    toggleRentStatus,
  } = useApp();

  const car = cars.find((item) => item.id === id);

  if (!car) {
    return (
      <section className="mx-auto my-12 w-[min(1320px,calc(100%-32px))] rounded-[3px] bg-softPaper p-10 text-center sm:w-[min(1320px,calc(100%-64px))]">
        <h1 className="mb-2 font-serifBrand text-2xl text-ink">
          Không tìm thấy thông tin xe
        </h1>
        <p className="mb-5 text-sm text-mutedInk">
          Đầu xe này có thể đã được gỡ khỏi danh sách.
        </p>
        <Link
          to="/"
          className="inline-flex min-h-[40px] items-center rounded-[4px] border border-emeraldDeep bg-emeraldDeep px-4 text-[13px] font-semibold text-white"
        >
          Quay lại danh sách xe
        </Link>
      </section>
    );
  }

  const isAvail = car.status === 'available';
  const canRelease = isOwner || (car.rentedBy !== undefined && car.rentedBy === currentUser?.id);

  return (
    <section className="mx-auto my-8 mb-[72px] w-[min(1320px,calc(100%-32px))] sm:w-[min(1320px,calc(100%-64px))]">
      <nav
        className="mb-5 flex flex-wrap items-center gap-2 text-xs text-mutedInk"
        aria-label="Đường dẫn"
      >
        <Link to="/" className="underline hover:text-ink">
          Danh sách xe
        </Link>
        <span aria-hidden="true">/</span>
        <span>{car.type}</span>
        <span aria-hidden="true">/</span>
        <span className="text-ink">{car.name}</span>
      </nav>

      <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div className="aspect-[4/3] overflow-hidden rounded-[3px] bg-[#eeece8]">
          <img
            src={car.image}
            alt={`Ảnh thực tế xe ${car.name} tại ${car.location}`}
            className="h-full w-full object-cover"
          />
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-emeraldDeep">
            <span
              className="mr-2 inline-block h-[7px] w-[7px] rounded-full bg-emeraldBrand align-middle"
              aria-hidden="true"
            />
            {car.brand} · {car.type}
          </p>
          <h1 className="mt-2.5 mb-3 font-serifBrand text-[clamp(28px,3.2vw,42px)] font-normal leading-tight tracking-tight text-ink">
            {car.name}
          </h1>
          <p className="text-[26px] font-bold text-emeraldDeep">
            {formatCurrency(car.price)}
            <small className="ml-1.5 text-[13px] font-normal text-mutedInk">
              / ngày
            </small>
          </p>

          <dl className="my-5">
            <div className="flex items-start justify-between gap-4 border-b border-line py-2.5 text-[13px]">
              <dt className="text-mutedInk">Số chỗ ngồi</dt>
              <dd className="font-medium text-ink">{car.seats} chỗ</dd>
            </div>
            <div className="flex items-start justify-between gap-4 border-b border-line py-2.5 text-[13px]">
              <dt className="text-mutedInk">Hộp số</dt>
              <dd className="font-medium text-ink">{car.transmission}</dd>
            </div>
            <div className="flex items-start justify-between gap-4 border-b border-line py-2.5 text-[13px]">
              <dt className="text-mutedInk">Nhiên liệu</dt>
              <dd className="font-medium text-ink">{car.fuel}</dd>
            </div>
            <div className="flex items-start justify-between gap-4 border-b border-line py-2.5 text-[13px]">
              <dt className="text-mutedInk">Biển kiểm soát</dt>
              <dd className="font-mono font-medium text-ink">{car.plate}</dd>
            </div>
            <div className="flex items-start justify-between gap-4 border-b border-line py-2.5 text-[13px]">
              <dt className="text-mutedInk">Điểm giao xe</dt>
              <dd className="font-medium text-ink">{car.location}</dd>
            </div>
            <div className="flex items-start justify-between gap-4 border-b border-line py-2.5 text-[13px]">
              <dt className="text-mutedInk">Tình trạng</dt>
              <dd className="font-medium text-ink">
                {isAvail ? 'Sẵn sàng giao ngay' : 'Đang có khách thuê'}
              </dd>
            </div>
          </dl>

          <div className="mt-5 flex flex-wrap gap-2.5">
            {isAvail ? (
              <button
                type="button"
                onClick={() => toggleRentStatus(car.id)}
                className="min-h-[42px] rounded-[4px] border border-emeraldDeep bg-emeraldDeep px-5 text-[13px] font-semibold text-white hover:bg-[#064e3b]"
              >
                Đặt thuê xe này
              </button>
            ) : canRelease ? (
              <button
                type="button"
                onClick={() => toggleRentStatus(car.id)}
                className="min-h-[42px] rounded-[4px] border border-emeraldDeep bg-emeraldDeep px-5 text-[13px] font-semibold text-white hover:bg-[#064e3b]"
              >
                {isOwner ? 'Đánh dấu đã trả xe' : 'Hủy giữ xe'}
              </button>
            ) : (
              <button
                type="button"
                disabled
                className="min-h-[42px] cursor-not-allowed rounded-[4px] border border-line bg-softPaper px-5 text-[13px] font-semibold text-mutedInk"
              >
                Xe đang có khách thuê
              </button>
            )}

            {isOwner && (
              <>
                <button
                  type="button"
                  onClick={() => openFormModal(car.id)}
                  className="min-h-[42px] rounded-[4px] border border-ink px-4 text-[13px] font-semibold text-ink hover:bg-softPaper"
                >
                  Chỉnh sửa
                </button>
                <button
                  type="button"
                  onClick={() => {
                    deleteCar(car.id);
                    navigate('/');
                  }}
                  className="min-h-[42px] rounded-[4px] border border-red-700 px-4 text-[13px] font-semibold text-red-700 hover:bg-red-50"
                >
                  Xóa xe
                </button>
              </>
            )}

            <Link
              to="/"
              className="inline-flex min-h-[42px] items-center rounded-[4px] border border-ink px-4 text-[13px] font-semibold text-ink hover:bg-softPaper"
            >
              Quay lại
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-9 max-w-[72ch] border-t border-line pt-6">
        <h2 className="mb-2 text-lg font-semibold text-ink">
          Thông tin thêm về xe
        </h2>
        <p className="text-sm leading-relaxed text-[#3d453a]">{car.desc}</p>
      </div>
    </section>
  );
}
