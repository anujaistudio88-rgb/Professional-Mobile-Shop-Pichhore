import { api } from '../lib/api.js';
import { whatsappLink } from '../lib/format.js';
import { inputClass, labelClass } from '../lib/styles.js';
import { ClockIcon, WrenchIcon } from 'lucide-react';
import { useState } from 'react';

export function RepairPage({ showToast, reload, phone, shopName, offers }) {
  let [form, setForm] = useState({
      name: '',
      phone: '',
      model: '',
      details: '',
      problem: '',
    }),
    [errors, setErrors] = useState({}),
    [sending, setSending] = useState(false),
    [sent, setSent] = useState(false),
    k = (d) => (v) => {
      if (
        (setForm({
          ...form,
          [d]: v.target.value,
        }),
        errors[d])
      )
        setErrors({
          ...errors,
          [d]: undefined,
        });
    },
    w = (d) =>
      errors[d]
        ? inputClass.replace('border-[var(--line)]', 'border-red-500') + ' ring-4 ring-red-100'
        : inputClass,
    $ = (d) =>
      errors[d] ? (
        <p className="mt-1.5 text-[12px] font-extrabold text-red-600">
          {'⚠️ '}
          {errors[d]}
        </p>
      ) : null,
    submit = async () => {
      let d = {
          name: 'Apna Naam',
          phone: 'Apna Mobile Number',
          model: 'Mobile ka Naam / Model',
          details: 'Other Jankari - RAM / ROM / Model',
          problem: 'Problem kya hai?',
        },
        v = {};
      Object.keys(d).forEach((Q) => {
        if (!form[Q].trim()) v[Q] = `Ye dabba khali hai — ${d[Q]} bharo`;
      });
      let h = form.phone.replace(/\D/g, '');
      if (!v.phone && h.length !== 10)
        v.phone = 'Mobile number me pure 10 digit bharo — koi bhi 10 digit chalenge';
      setErrors(v);
      let S = Object.keys(d).find((Q) => v[Q]);
      if (S) {
        showToast(v[S]);
        return;
      }
      setSending(true);
      try {
        (await api.submitRepair({
          name: form.name.trim(),
          phone: h,
          model: form.model.trim(),
          details: form.details.trim(),
          problem: form.problem.trim(),
        }),
          setSent(true),
          showToast('Repair request dukaan pahunch gayi 🔧'),
          reload());
      } catch {
        showToast('Request nahi gayi, phir try karo');
      }
      setSending(false);
    };
  return (
    <>
      <h1 className="mt-4 text-[30px] font-extrabold text-[var(--navy)]">Repair</h1>
      {offers.length > 0 && (
        <section className="mt-3">
          <h2 className="text-[16px] font-extrabold text-[var(--navy)]">🔧 Repair Offers</h2>
          <div className="no-scrollbar -mx-4 mt-2.5 flex gap-2.5 overflow-x-auto px-4 pb-2">
            {offers.map((d) => (
              <a
                key={d.id}
                href={whatsappLink(
                  phone,
                  `Namaste ${shopName}, repair offer ke baare me puchna hai: ${d.title}${d.price ? ` (${d.price})` : ''}`,
                )}
                target="_blank"
                rel="noopener"
                className="w-[190px] shrink-0 rounded-[18px] p-3.5 text-white shadow-lg shadow-violet-600/25 active:scale-[.98]"
                style={{
                  background: 'linear-gradient(140deg,#5b21b6,#2563eb)',
                }}
              >
                {d.price && (
                  <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-extrabold text-violet-700">
                    {d.price}
                  </span>
                )}
                <div className="mt-1.5 text-[14.5px] font-extrabold leading-tight [overflow-wrap:anywhere]">
                  {d.title}
                </div>
                {d.detail && (
                  <p className="mt-1 text-[11px] font-semibold text-blue-100 [overflow-wrap:anywhere]">
                    {d.detail}
                  </p>
                )}
                <div className="mt-2 text-[11px] font-extrabold">WhatsApp par pucho →</div>
              </a>
            ))}
          </div>
        </section>
      )}
      <section className="mt-3 rounded-[22px] border border-[var(--line)] bg-white p-4 shadow-[0_10px_30px_rgba(10,31,68,.07)]">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-green-50 text-green-600">
            <WrenchIcon className="h-6 w-6" />
          </span>
          <div>
            <h2 className="text-[18px] font-extrabold text-[var(--navy)]">Mobile Repair</h2>
            <p className="flex items-center gap-1 text-[12px] font-semibold text-[var(--muted)]">
              <ClockIcon className="h-3.5 w-3.5" />
              {' 30 min service • Expert technicians'}
            </p>
          </div>
        </div>
        <div className="mt-4 rounded-2xl bg-blue-50/60 p-3.5">
          <h3 className="text-[17px] font-extrabold text-[var(--navy)]">Repair Request Bhejo</h3>
          <div className="mt-3 space-y-3">
            <div>
              <label className={labelClass}>Apna Naam</label>
              <input
                value={form.name}
                onChange={k('name')}
                placeholder="Apna naam likhen"
                className={w('name')}
              />
              {$('name')}
            </div>
            <div>
              <label className={labelClass}>Apna Mobile Number</label>
              <input
                value={form.phone}
                inputMode="numeric"
                maxLength={10}
                onChange={(d) => {
                  if (
                    (setForm({
                      ...form,
                      phone: d.target.value.replace(/\D/g, ''),
                    }),
                    errors.phone)
                  )
                    setErrors({
                      ...errors,
                      phone: undefined,
                    });
                }}
                placeholder="10-digit mobile number"
                className={w('phone')}
              />
              {$('phone')}
            </div>
            <div>
              <label className={labelClass}>Mobile ka Naam / Model</label>
              <input
                value={form.model}
                onChange={k('model')}
                placeholder="Jaise: Realme C35"
                className={w('model')}
              />
              {$('model')}
            </div>
            <div>
              <label className={labelClass}>Other Jankari - RAM / ROM / Model</label>
              <input
                value={form.details}
                onChange={k('details')}
                placeholder="Jaise: 4/64"
                className={w('details')}
              />
              {$('details')}
            </div>
            <div>
              <label className={labelClass}>Problem kya hai?</label>
              <textarea
                value={form.problem}
                onChange={k('problem')}
                rows={3}
                placeholder="Jaise: Screen toot gayi hai, battery jaldi khatam hoti hai..."
                className={w('problem')}
              />
              {$('problem')}
            </div>
            <div className="rounded-xl border border-dashed border-blue-200 bg-white px-3 py-3 text-center text-[12px] font-bold text-[var(--muted)]">
              📷 Photo uploads are not available yet — gallery / camera se photo abhi nahi lag sakti. Problem
              likh kar bhej do, dukaan par photo dikha dena.
            </div>
          </div>
          <button
            onClick={() => void submit()}
            disabled={sending}
            className="mt-4 w-full rounded-2xl bg-[var(--blue)] py-4 text-[15px] font-extrabold text-white shadow-lg shadow-blue-600/30 active:scale-[.98] disabled:opacity-60"
          >
            {sending ? 'Bhej rahe hain…' : sent ? '✓ Request Bhej Di — Ek Aur Bhejo' : 'Repair Request Bhejo'}
          </button>
          {sent && (
            <p className="pop mt-3 rounded-xl bg-green-50 px-3 py-2.5 text-center text-[12px] font-bold text-green-700">
              Request mil gayi! Dukaan se call aayega. Jaldi hai to WhatsApp kar do.
            </p>
          )}
          <a
            href={whatsappLink(
              phone,
              `Namaste ${shopName}, mobile repair karwana hai. Naam: ${form.name || '—'}, Number: ${form.phone || '—'}, Model: ${form.model || '—'}, Problem: ${form.problem || '—'}`,
            )}
            target="_blank"
            rel="noopener"
            className="mt-3 block rounded-2xl bg-green-50 py-3.5 text-center text-[13.5px] font-extrabold text-green-700 ring-1 ring-green-100 active:scale-[.98]"
          >
            WhatsApp par Repair Bolo
          </a>
        </div>
      </section>
    </>
  );
}
