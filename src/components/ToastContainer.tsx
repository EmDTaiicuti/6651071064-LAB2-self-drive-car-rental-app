import { useApp } from '../context/useApp';

export function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-50 grid max-w-[min(360px,calc(100vw-32px))] gap-2"
      role="status"
      aria-live="polite"
    >
      {toasts.map((item) => (
        <div
          key={item.id}
          className={`flex items-center justify-between gap-3 rounded-[3px] px-4 py-3 text-[13px] text-paper shadow-lg ${
            item.kind === 'error' ? 'bg-red-800' : 'bg-ink'
          }`}
        >
          <span>{item.message}</span>
          <button
            type="button"
            onClick={() => dismissToast(item.id)}
            aria-label="Đóng thông báo"
            className="text-xs opacity-80 hover:opacity-100"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
