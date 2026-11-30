import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/useApp';
import { debounce } from '../utils';

const NAV_ITEMS: Array<{ id: 'all' | 'city' | 'family' | 'electric'; label: string }> = [
  { id: 'all', label: 'Tất cả xe' },
  { id: 'city', label: 'Đi phố' },
  { id: 'family', label: 'Gia đình 7 chỗ' },
  { id: 'electric', label: 'Xe điện' },
];

export function Header() {
  const {
    currentUser,
    isOwner,
    searchQuery,
    setSearchQuery,
    zoneFilter,
    setZoneFilter,
    openAuthModal,
    openFormModal,
    quickLogin,
    logout,
  } = useApp();

  const [inputValue, setInputValue] = useState(searchQuery);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBoxRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const debouncedSetSearch = useMemo(
    () => debounce((value: string) => setSearchQuery(value), 250),
    [setSearchQuery],
  );

  useEffect(() => {
    setInputValue(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (menuBoxRef.current && !menuBoxRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleZoneClick = (zone: 'all' | 'city' | 'family' | 'electric') => {
    setZoneFilter(zone);
    if (location.pathname !== '/') {
      navigate('/');
    }
  };

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-[#fffefaf5] backdrop-blur-md">
      <div className="mx-auto flex min-h-[74px] w-[min(1320px,calc(100%-32px))] flex-wrap items-center gap-3 py-2.5 sm:w-[min(1320px,calc(100%-64px))] sm:gap-5 lg:flex-nowrap lg:py-0">
        <Link
          to="/"
          onClick={() => setZoneFilter('all')}
          className="grid flex-none content-center leading-tight text-emeraldDeep"
        >
          <span className="text-xs">Thuê xe</span>
          <strong className="whitespace-nowrap font-serifBrand text-[22px] tracking-tight">
            Gara Gia Định
            <span
              className="ml-1.5 inline-block h-2 w-2 rounded-full bg-emeraldBrand"
              aria-hidden="true"
            />
          </strong>
        </Link>

        <nav
          className="order-3 flex w-full gap-4 overflow-x-auto border-t border-line pt-2 lg:order-none lg:w-auto lg:self-stretch lg:border-0 lg:pt-0"
          aria-label="Danh mục chính"
        >
          {NAV_ITEMS.map((item) => {
            const active = location.pathname === '/' && zoneFilter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => handleZoneClick(item.id)}
                className={`relative flex items-center whitespace-nowrap py-1.5 text-[13px] font-semibold transition-colors ${
                  active ? 'text-emeraldDeep' : 'text-ink hover:text-emeraldDeep'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-emeraldDeep"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div
          className="order-2 flex min-h-[40px] w-full flex-1 items-center rounded-full border border-line bg-white px-4 lg:order-none lg:ml-auto lg:max-w-[270px]"
          role="search"
        >
          <input
            type="search"
            value={inputValue}
            onChange={(e) => {
              const next = e.target.value;
              setInputValue(next);
              debouncedSetSearch(next);
              if (location.pathname !== '/') navigate('/');
            }}
            placeholder="Tìm tên xe, hãng, quận..."
            aria-label="Tìm xe cho thuê"
            className="w-full min-w-0 flex-1 bg-transparent py-1 text-[13px] text-ink placeholder:text-mutedInk focus:outline-none"
          />
          <svg
            className="h-4 w-4 shrink-0 text-mutedInk"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m16 16 4.5 4.5" />
          </svg>
        </div>

        <div
          ref={menuBoxRef}
          className="relative ml-auto flex items-center gap-2.5 lg:ml-0"
        >
          {!currentUser ? (
            <button
              type="button"
              onClick={openAuthModal}
              className="inline-flex min-h-[40px] items-center rounded-[4px] border border-ink px-4 py-2 text-[13px] font-semibold text-ink transition hover:bg-softPaper"
            >
              Đăng nhập
            </button>
          ) : (
            <>
              <button
                type="button"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((prev) => !prev)}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-line bg-paper px-3 py-1.5 text-[13px] font-semibold text-ink hover:bg-softPaper"
              >
                <span>{currentUser.name}</span>
                <span className="rounded-full bg-sageBand px-2 py-0.5 text-[11px] font-semibold text-emeraldDeep">
                  {currentUser.roleLabel}
                </span>
              </button>

              {isOwner && (
                <button
                  type="button"
                  onClick={() => openFormModal()}
                  className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-[4px] border border-emeraldDeep bg-emeraldDeep px-3.5 py-2 text-[13px] font-semibold text-white transition hover:bg-[#064e3b]"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  <span>Đăng xe mới</span>
                </button>
              )}

              {menuOpen && (
                <div className="absolute right-0 top-[calc(100%+10px)] z-30 w-[min(270px,calc(100vw-32px))] rounded-lg border border-line bg-paper p-1.5 shadow-xl">
                  <div className="border-b border-line px-2.5 py-2">
                    <strong className="block text-sm text-ink">{currentUser.name}</strong>
                    <small className="block text-xs text-mutedInk">
                      {currentUser.email} · {currentUser.roleLabel}
                    </small>
                  </div>
                  <div className="grid gap-0.5 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        quickLogin(isOwner ? 'customer' : 'owner');
                        setMenuOpen(false);
                      }}
                      className="flex min-h-[38px] w-full items-center rounded px-2.5 text-left text-[13px] text-ink hover:bg-softPaper hover:text-emeraldDeep"
                    >
                      Chuyển sang {isOwner ? 'Khách thuê' : 'Chủ gara'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setMenuOpen(false);
                      }}
                      className="flex min-h-[38px] w-full items-center rounded px-2.5 text-left text-[13px] text-ink hover:bg-softPaper hover:text-emeraldDeep"
                    >
                      Đăng xuất
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </header>
  );
}
