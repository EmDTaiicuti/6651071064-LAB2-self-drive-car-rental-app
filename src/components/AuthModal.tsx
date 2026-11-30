import { useRef, useState, type FormEvent } from 'react';
import { DEMO_ACCOUNTS } from '../context/appContextDef';
import { useApp } from '../context/useApp';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';
import { validateEmail } from '../utils';

export function AuthModal() {
  const { authModalOpen, closeAuthModal, loginWithCredentials, quickLogin } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const dialogRef = useRef<HTMLDivElement>(null);

  useModalFocusTrap(authModalOpen, dialogRef, closeAuthModal);

  if (!authModalOpen) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validateEmail(email)) {
      setError('Địa chỉ email chưa đúng định dạng.');
      return;
    }
    const err = loginWithCredentials(email, password);
    if (err) {
      setError(err);
    } else {
      setError('');
      setEmail('');
      setPassword('');
    }
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#1c211b88] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closeAuthModal();
      }}
    >
      <div
        ref={dialogRef}
        className="max-h-[calc(100dvh-32px)] w-[min(440px,100%)] overflow-y-auto rounded-[5px] border border-line bg-paper text-ink shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <h2 id="auth-modal-title" className="text-lg font-semibold">
            Đăng nhập tài khoản
          </h2>
          <button
            type="button"
            onClick={closeAuthModal}
            aria-label="Đóng hộp thoại đăng nhập"
            className="grid h-9 w-9 place-items-center rounded text-mutedInk hover:bg-softPaper hover:text-ink"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-3.5 p-5 text-[13px]">
          <label className="grid gap-1.5 text-xs font-semibold">
            Email *
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Nhập email..."
              className="min-h-[40px] rounded-[3px] border border-[#cdd1c7] bg-white px-2.5 py-2 text-[13px] font-normal"
            />
          </label>
          <label className="grid gap-1.5 text-xs font-semibold">
            Mật khẩu *
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Nhập mật khẩu..."
              className="min-h-[40px] rounded-[3px] border border-[#cdd1c7] bg-white px-2.5 py-2 text-[13px] font-normal"
            />
          </label>

          {error && <p className="text-xs font-medium text-red-700">{error}</p>}

          <div className="grid gap-2 rounded border border-line bg-softPaper p-3 text-xs">
            <strong className="text-emeraldDeep">
              Tài khoản dùng thử (lưu cục bộ):
            </strong>
            {DEMO_ACCOUNTS.map((acc) => (
              <div
                key={acc.id}
                className="flex items-center justify-between gap-2"
              >
                <div>
                  <div className="font-semibold text-ink">{acc.roleLabel}</div>
                  <div className="font-mono text-mutedInk">
                    {acc.email} / {acc.password}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    quickLogin(acc.role);
                    setError('');
                  }}
                  className="rounded-[3px] border border-line bg-paper px-2.5 py-1 text-xs font-semibold text-ink hover:border-emeraldDeep hover:text-emeraldDeep"
                >
                  Vào ngay
                </button>
              </div>
            ))}
          </div>

          <div className="mt-1 flex justify-end gap-2.5">
            <button
              type="button"
              onClick={closeAuthModal}
              className="min-h-[40px] rounded-[4px] border border-ink px-4 text-[13px] font-semibold text-ink hover:bg-softPaper"
            >
              Đóng
            </button>
            <button
              type="submit"
              className="min-h-[40px] rounded-[4px] border border-emeraldDeep bg-emeraldDeep px-5 text-[13px] font-semibold text-white hover:bg-[#064e3b]"
            >
              Đăng nhập
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
