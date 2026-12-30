import { api } from '../lib/api.js';
import { whatsappLink } from '../lib/format.js';
import { MessageCircleIcon, PhoneIcon } from 'lucide-react';

export function RepairList(props) {
  let decide = async (t, l) => {
    try {
      if (
        (await api.decideRepair({
          id: t.id,
          accept: l,
        }),
        props.setRepairs((r) =>
          r.map((u) =>
            u.id === t.id
              ? {
                  ...u,
                  status: l ? 'accepted' : 'denied',
                }
              : u,
          ),
        ),
        l)
      )
        props.showToast('Request Accept ho gayi ✅ Ab neeche WhatsApp ya Call karo');
      else
        (props.showToast('Request Deny kar di — kuch der me yahan se gayab ho jayegi'),
          window.setTimeout(() => {
            props.setRepairs((r) => r.filter((u) => u.id !== t.id));
          }, 3000));
      props.reload();
    } catch {
      props.showToast('Update nahi hua, phir try karo');
    }
  };
  if (props.repairs.length === 0)
    return (
      <p className="mt-2 text-[12.5px] font-semibold text-[var(--muted)]">
        Abhi koi repair request nahi hai.
      </p>
    );
  return (
    <div className="mt-2 space-y-2">
      {props.repairs.map((t) => (
        <div key={t.id} className="rounded-xl border border-[var(--line)] bg-white p-3">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 text-[13px] font-extrabold text-[var(--navy)] [overflow-wrap:anywhere]">
              {t.name}
              {t.model ? ` • ${t.model}` : ''}
            </div>
            <span
              className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold ${t.status === 'accepted' || t.status === 'done' ? 'bg-green-100 text-green-700' : t.status === 'denied' ? 'bg-slate-100 text-slate-500' : 'bg-red-100 text-red-700'}`}
            >
              {t.status === 'accepted' || t.status === 'done'
                ? 'ACCEPTED'
                : t.status === 'denied'
                  ? 'DENIED'
                  : 'PENDING'}
            </span>
          </div>
          <p className="mt-1 text-[12px] font-semibold text-[var(--muted)] [overflow-wrap:anywhere]">
            {'📱 '}
            {t.phone}
            {t.model ? ` • Model: ${t.model}` : ' • Model nahi likha'}
            {t.details ? ` • RAM/ROM: ${t.details}` : ''}
          </p>
          {t.problem && (
            <p className="mt-1 text-[12.5px] font-bold text-[var(--ink)] [overflow-wrap:anywhere]">
              {'🔧 Problem: '}
              {t.problem}
            </p>
          )}
          <p className="mt-1 text-[11px] font-semibold text-[var(--muted)]">
            {new Date(t.createdAt).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })}
          </p>
          {t.status === 'denied' && (
            <p className="pop mt-2 rounded-xl bg-slate-100 px-3 py-2.5 text-center text-[12px] font-extrabold text-slate-500">
              🚫 Deny kar di hai — kuch der me ye request yahan se gayab ho jayegi…
            </p>
          )}
          {t.status === 'pending' && (
            <div className="mt-2.5 flex gap-2">
              <button
                type="button"
                onClick={() => void decide(t, true)}
                className="min-h-[48px] flex-1 rounded-xl bg-green-600 py-2.5 text-[13px] font-extrabold text-white active:scale-95"
              >
                ✓ Accept Karo
              </button>
              <button
                type="button"
                onClick={() => void decide(t, false)}
                className="min-h-[48px] flex-1 rounded-xl bg-red-50 py-2.5 text-[13px] font-extrabold text-red-600 ring-1 ring-red-100 active:scale-95"
              >
                ✕ Deny Karo
              </button>
            </div>
          )}
          {(t.status === 'accepted' || t.status === 'done') && (
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <a
                href={whatsappLink(
                  `91${t.phone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '')}`,
                  `Namaste ${t.name} ji, ${props.shopName} se bol rahe hain. Aapki mobile repair request accept ho gayi hai${t.model ? ` (${t.model})` : ''}. Aap dukaan par aa jaiye, hum mobile theek kar denge. Kaunsi taareekh ko aaoge, bata dijiye.`,
                )}
                target="_blank"
                rel="noopener"
                aria-label={`${t.name} ko WhatsApp pe baat karein`}
                className="flex min-h-[56px] items-center justify-center gap-1.5 rounded-xl bg-green-600 px-2 py-3 text-center text-[13px] font-extrabold leading-tight text-white shadow-lg active:scale-[.98]"
              >
                <MessageCircleIcon className="h-5 w-5 shrink-0" />
                {' WhatsApp pe baat karein'}
              </a>
              <a
                href={`tel:+91${t.phone
                  .replace(/\D/g, '')
                  .replace(/^91(?=\d{10}$)/, '')
                  .replace(/^0+(?=\d{10}$)/, '')}`}
                aria-label={`${t.name} ko call karein`}
                className="flex min-h-[56px] items-center justify-center gap-1.5 rounded-xl bg-[var(--navy)] px-2 py-3 text-center text-[13px] font-extrabold leading-tight text-white shadow-lg active:scale-[.98]"
              >
                <PhoneIcon className="h-5 w-5 shrink-0" />
                {' Call karein'}
              </a>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
