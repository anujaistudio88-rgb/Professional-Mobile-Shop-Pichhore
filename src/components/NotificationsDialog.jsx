import { LoginForm } from './LoginForm.jsx';
import { RepairList } from './RepairList.jsx';
import { BellIcon, XIcon } from 'lucide-react';

export function NotificationsDialog({
  isOwner,
  repairs,
  setRepairs,
  showToast,
  reload,
  shopName,
  close,
  onLoggedIn,
}) {
  const pendingCount = repairs.filter((repair) => repair.status === 'pending').length;
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]">
      <div className="flex min-h-full items-start justify-center">
        {!isOwner ? (
          <div className="pop relative w-full max-w-[430px] rounded-[28px] bg-white p-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <h2 className="pt-1 text-[28px] font-extrabold leading-tight text-black">Owner Login</h2>
              <button
                type="button"
                aria-label="Band karo"
                onClick={close}
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-rose-50 text-black active:scale-90"
              >
                <XIcon className="h-6 w-6" />
              </button>
            </div>
            <p className="mt-3 text-[15px] font-semibold leading-relaxed text-[#6b5d5d]">
              Notifications dekhne ke liye Owner Login karo.
            </p>
            <div className="mt-4">
              <LoginForm onLoggedIn={onLoggedIn} />
            </div>
            <button
              type="button"
              onClick={close}
              className="mt-4 min-h-[64px] w-full rounded-2xl border-2 border-black bg-white px-3 py-4 text-[17px] font-extrabold text-black active:scale-[.98]"
            >
              Band Karo
            </button>
          </div>
        ) : (
          <div className="pop w-full max-w-[430px] rounded-[24px] bg-white p-4 shadow-2xl">
            <div className="flex items-center gap-2">
              <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#222] text-white">
                <BellIcon className="h-5 w-5" />
                {pendingCount > 0 && (
                  <span className="absolute -right-1 -top-1 grid h-[20px] min-w-[20px] place-items-center rounded-full bg-red-500 px-1 text-[11px] font-extrabold text-white">
                    {pendingCount}
                  </span>
                )}
              </span>
              <h2 className="min-w-0 flex-1 text-[20px] font-extrabold text-[var(--navy)]">
                Repair Requests
              </h2>
              <button
                type="button"
                aria-label="Band karo"
                onClick={close}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-rose-50 text-black active:scale-90"
              >
                <XIcon className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-2 text-[12.5px] font-bold text-[var(--muted)]">
              {pendingCount > 0
                ? `🔴 ${pendingCount} nayi request pending hai — Accept ya Deny karo`
                : 'Koi pending request nahi hai'}
            </p>
            <RepairList
              repairs={repairs}
              setRepairs={setRepairs}
              showToast={showToast}
              reload={reload}
              shopName={shopName}
            />
          </div>
        )}
      </div>
    </div>
  );
}
