import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Link } from 'react-router-dom';
import { useApp } from '../context/useApp';
import type { CarItem } from '../types';
import { formatCurrency, truncateText } from '../utils';

interface CarCardProps {
  car: CarItem;
}

export function CarCard({ car }: CarCardProps) {
  const { isOwner, openFormModal, deleteCar } = useApp();
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: car.id, disabled: !isOwner });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const isAvail = car.status === 'available';

  return (
    <article
      ref={setNodeRef}
      style={style}
      className={`group min-w-0 ${isDragging ? 'z-10 opacity-50' : ''}`}
    >
      <div className="relative">
        <Link
          to={`/item/${car.id}`}
          className="block aspect-[4/3] overflow-hidden rounded-[2px] bg-[#eeece8]"
        >
          <img
            src={car.image}
            alt={`Ảnh thực tế xe ${car.name} tại ${car.location}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.025]"
          />
        </Link>

        <span
          className={`pointer-events-none absolute bottom-2.5 left-2.5 rounded-[2px] px-2 py-1 text-[11px] font-semibold ${
            isAvail
              ? 'bg-[#fffefaf2] text-ink'
              : 'bg-[#242723e6] text-paper'
          }`}
        >
          {isAvail ? 'Sẵn sàng' : 'Đang thuê'}
        </span>

        {isOwner && (
          <button
            type="button"
            {...attributes}
            {...listeners}
            aria-label={`Kéo để sắp xếp vị trí xe ${car.name}`}
            className="absolute right-2 top-2 cursor-grab rounded-[2px] bg-[#fffefaf2] px-2 py-1 text-[11px] font-semibold text-ink shadow-sm active:cursor-grabbing"
          >
            Kéo sắp xếp
          </button>
        )}
      </div>

      <div className="pt-3">
        <p className="mb-1 text-xs text-mutedInk">
          {car.type} · {car.seats} chỗ · {car.transmission}
        </p>
        <h3 className="mb-1.5 text-base font-semibold leading-snug tracking-tight text-ink">
          <Link
            to={`/item/${car.id}`}
            className="hover:text-emeraldDeep hover:underline hover:underline-offset-4"
          >
            {car.name}
          </Link>
        </h3>
        <p className="text-[17px] font-bold tracking-tight text-emeraldDeep">
          {formatCurrency(car.price)}
          <small className="ml-1 text-xs font-normal text-mutedInk">/ ngày</small>
        </p>
        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-mutedInk">
          <svg
            className="h-3.5 w-3.5 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
            <circle cx="12" cy="10" r="2" />
          </svg>
          <span>{truncateText(car.location, 28)}</span>
        </p>

        {isOwner && (
          <div className="mt-2 flex items-center gap-3 text-xs text-mutedInk">
            <button
              type="button"
              onClick={() => openFormModal(car.id)}
              className="underline underline-offset-4 hover:text-ink"
            >
              Sửa
            </button>
            <button
              type="button"
              onClick={() => deleteCar(car.id)}
              className="underline underline-offset-4 hover:text-red-700"
            >
              Xóa
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
