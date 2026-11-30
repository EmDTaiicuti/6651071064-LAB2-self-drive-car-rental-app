import { Link } from 'react-router-dom';
import { useApp } from '../context/useApp';

export function Footer() {
  const { setZoneFilter } = useApp();

  return (
    <footer className="border-t border-line bg-softPaper">
      <div className="mx-auto grid w-[min(1320px,calc(100%-32px))] grid-cols-1 gap-6 py-9 sm:w-[min(1320px,calc(100%-64px))] md:grid-cols-[1.6fr_1fr_1fr] md:gap-9">
        <section>
          <Link
            to="/"
            onClick={() => setZoneFilter('all')}
            className="inline-block font-serifBrand text-[22px] font-bold tracking-tight text-emeraldDeep"
          >
            Gara Gia Định
            <span
              className="ml-1.5 inline-block h-2 w-2 rounded-full bg-emeraldBrand"
              aria-hidden="true"
            />
          </Link>
          <p className="mt-2 max-w-[38ch] text-xs leading-relaxed text-mutedInk">
            Dịch vụ cho thuê xe tự lái theo ngày tại TP. Hồ Chí Minh. Giá niêm yết rõ ràng, xe bảo dưỡng định kỳ và giao nhận tận nơi.
          </p>
        </section>

        <nav aria-label="Dòng xe cho thuê">
          <h2 className="mb-2 text-[13px] font-semibold text-ink">Dòng xe cho thuê</h2>
          <div className="grid gap-1.5 text-xs text-mutedInk">
            <Link to="/" onClick={() => setZoneFilter('all')} className="hover:underline">
              Tất cả đầu xe
            </Link>
            <Link to="/" onClick={() => setZoneFilter('city')} className="hover:underline">
              Xe đi phố 5 chỗ
            </Link>
            <Link to="/" onClick={() => setZoneFilter('family')} className="hover:underline">
              SUV &amp; MPV 7 chỗ
            </Link>
            <Link to="/" onClick={() => setZoneFilter('electric')} className="hover:underline">
              Xe điện VinFast
            </Link>
          </div>
        </nav>

        <div>
          <h2 className="mb-2 text-[13px] font-semibold text-ink">Bãi xe &amp; Hỗ trợ</h2>
          <div className="grid gap-1.5 text-xs text-mutedInk">
            <span>214 Phan Xích Long, Phú Nhuận</span>
            <span>Hotline: 0909 684 210</span>
            <span>Mở cửa: 07:00 – 21:00 hằng ngày</span>
          </div>
        </div>
      </div>

      <div className="mx-auto flex w-[min(1320px,calc(100%-32px))] flex-wrap justify-between gap-2 border-t border-[#dce0d3] py-4 text-xs text-mutedInk sm:w-[min(1320px,calc(100%-64px))]">
        <span>© 2026 Gara Gia Định — Cho thuê xe tự lái TP.HCM</span>
        <span>Thủ tục CCCD + GPLX · Hỗ trợ 24/7</span>
      </div>
    </footer>
  );
}
