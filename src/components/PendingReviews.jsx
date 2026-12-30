import { api } from '../lib/api.js';
import { StarIcon } from 'lucide-react';

export function PendingReviews(props) {
  let decide = async (t, l) => {
    try {
      (await api.decideReview({
        id: t.id,
        approve: l,
      }),
        props.setPending(props.pending.filter((r) => r.id !== t.id)),
        props.showToast(l ? 'Review approve ho gaya — ab sabko dikhega ✅' : 'Review deny kar diya'),
        props.reload());
    } catch {
      props.showToast('Update nahi hua, phir try karo');
    }
  };
  if (props.pending.length === 0)
    return (
      <p className="mt-2 text-[12.5px] font-semibold text-[var(--muted)]">
        Approval ke liye koi review pending nahi hai.
      </p>
    );
  return (
    <div className="mt-2 space-y-2">
      {props.pending.map((t) => (
        <div key={t.id} className="rounded-xl border border-[var(--line)] bg-white p-3">
          <div className="text-[11px] font-extrabold text-[var(--blue)]">
            {'Product: '}
            {t.product}
          </div>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-[13.5px] font-extrabold text-[var(--navy)] [overflow-wrap:anywhere]">
              {t.name}
            </span>
            <span className="flex">
              {[1, 2, 3, 4, 5].map((l) => (
                <StarIcon
                  key={l}
                  className={`h-3.5 w-3.5 ${l <= t.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`}
                />
              ))}
            </span>
          </div>
          <p className="mt-1 text-[12.5px] font-medium text-[var(--muted)] [overflow-wrap:anywhere]">
            {t.text}
          </p>
          <div className="mt-2.5 flex gap-2">
            <button
              onClick={() => void decide(t, true)}
              className="flex-1 rounded-lg bg-green-600 py-2 text-[12px] font-extrabold text-white active:scale-95"
            >
              ✓ Accept Karo
            </button>
            <button
              onClick={() => void decide(t, false)}
              className="flex-1 rounded-lg bg-red-50 py-2 text-[12px] font-extrabold text-red-600 ring-1 ring-red-100 active:scale-95"
            >
              ✕ Deny Karo
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
