import { XIcon } from 'lucide-react';
import { useState } from 'react';
import { api, errorText } from '../lib/api.js';
import { inputClass, labelClass } from '../lib/styles.js';
import { LoginForm } from './LoginForm.jsx';

const MIN_PASSWORD_LENGTH = 8;

function Result({ result }) {
  if (!result) return null;
  return (
    <p
      role="status"
      className={`pop mt-3 rounded-xl px-3 py-2.5 text-[13px] font-extrabold leading-relaxed ${
        result.ok ? 'bg-green-50 text-green-700' : 'bg-rose-100 text-red-800'
      }`}
    >
      {result.text}
    </p>
  );
}

function UsernameForm({ username, reload, showToast }) {
  const [value, setValue] = useState('');
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);

  const save = async (event) => {
    event.preventDefault();
    const next = value.trim();
    if (!next) return setResult({ text: 'Naya username likho, phir Save dabao.' });
    if (next === username)
      return setResult({ text: 'Ye to abhi wala hi username hai — alag naya username likho.' });
    setBusy(true);
    try {
      await api.changeUsername({ username: next });
      await reload();
      setValue('');
      setResult({ ok: true, text: `Username badal gaya ✅ Agli baar Login me "${next}" likhna.` });
      showToast('Username badal gaya ✅');
    } catch (error) {
      setResult({ text: errorText(error) });
    }
    setBusy(false);
  };

  return (
    <form onSubmit={save} className="mt-4 rounded-[22px] border border-[var(--line)] bg-blue-50/50 p-4">
      <div className="text-[16px] font-extrabold text-[var(--navy)]">👤 Username</div>
      <div className={`${labelClass} mt-3`}>Abhi ka Username</div>
      <div className="rounded-xl border border-[var(--line)] bg-white px-3.5 py-3 text-[16px] font-extrabold text-black [overflow-wrap:anywhere]">
        {username}
      </div>
      <label htmlFor="new-username" className={`${labelClass} mt-3`}>
        Naya Username
      </label>
      <input
        id="new-username"
        value={value}
        onChange={(event) => {
          setValue(event.target.value);
          setResult(null);
        }}
        maxLength={80}
        autoComplete="off"
        autoCapitalize="none"
        placeholder="Jo naya username rakhna hai, wo likho"
        className={inputClass}
      />
      <button
        type="submit"
        disabled={busy}
        className="mt-3 min-h-[56px] w-full rounded-2xl bg-[var(--blue)] px-3 py-3.5 text-[15.5px] font-extrabold text-white shadow-lg shadow-blue-600/30 active:scale-[.98] disabled:opacity-60"
      >
        {busy ? 'Save ho raha hai…' : '💾 Sirf Username Save Karo'}
      </button>
      <Result result={result} />
    </form>
  );
}

const EMPTY_PASSWORDS = { current: '', next: '', repeat: '' };

function PasswordForm({ username, showToast }) {
  const [values, setValues] = useState(EMPTY_PASSWORDS);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);

  const save = async (event) => {
    event.preventDefault();
    if (!values.current) return setResult({ text: 'Pehle abhi ka Password likho.' });
    if (values.next.length < MIN_PASSWORD_LENGTH) {
      return setResult({ text: `Naya Password kam se kam ${MIN_PASSWORD_LENGTH} akshar ka rakho.` });
    }
    if (values.next !== values.repeat) {
      return setResult({ text: 'Naya Password dono dabbo me ek jaisa nahi hai — phir se likho.' });
    }
    setBusy(true);
    try {
      await api.changePassword({ currentPassword: values.current, newPassword: values.next });
      setValues(EMPTY_PASSWORDS);
      setResult({ ok: true, text: 'Password badal gaya ✅ Baaki sab phone / computer par Logout ho gaya.' });
      showToast('Password badal gaya ✅');
    } catch (error) {
      setResult({ text: errorText(error) });
    }
    setBusy(false);
  };

  const field = (key, label, autoComplete, placeholder) => (
    <>
      <label htmlFor={`password-${key}`} className={`${labelClass} mt-3`}>
        {label}
      </label>
      <input
        id={`password-${key}`}
        type="password"
        value={values[key]}
        onChange={(event) => {
          setValues({ ...values, [key]: event.target.value });
          setResult(null);
        }}
        maxLength={200}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className={inputClass}
      />
    </>
  );

  return (
    <form onSubmit={save} className="mt-3 rounded-[22px] border border-[var(--line)] bg-rose-50/60 p-4">
      <div className="text-[16px] font-extrabold text-[var(--navy)]">🔒 Password</div>
      <input type="text" value={username} autoComplete="username" readOnly hidden />
      {field('current', 'Abhi ka Password', 'current-password', 'Jo password abhi chal raha hai')}
      {field('next', 'Naya Password', 'new-password', `Kam se kam ${MIN_PASSWORD_LENGTH} akshar`)}
      {field('repeat', 'Naya Password Dobara', 'new-password', 'Wahi naya password phir se likho')}
      <button
        type="submit"
        disabled={busy}
        className="mt-3 min-h-[56px] w-full rounded-2xl bg-red-700 px-3 py-3.5 text-[15.5px] font-extrabold text-white shadow-lg active:scale-[.98] disabled:opacity-60"
      >
        {busy ? 'Save ho raha hai…' : '💾 Sirf Password Save Karo'}
      </button>
      <Result result={result} />
    </form>
  );
}

export function CredentialsDialog({ state, showToast, reload, close }) {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]">
      <div className="flex min-h-full items-start justify-center">
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Username / Password Change"
          className="pop relative w-full max-w-[430px] rounded-[28px] bg-white p-5 shadow-2xl"
        >
          <div className="flex items-start justify-between gap-3">
            <h3 className="min-w-0 pt-1 text-[24px] font-extrabold leading-tight text-black">
              Username / Password Change
            </h3>
            <button
              type="button"
              aria-label="Band karo"
              onClick={close}
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-rose-50 text-black active:scale-90"
            >
              <XIcon className="h-6 w-6" />
            </button>
          </div>
          {state.isOwner ? (
            <>
              <p className="mt-2 text-[13.5px] font-semibold leading-relaxed text-[#6b5d5d]">
                Dono hisse alag-alag hain — jo badalna hai sirf wahi bharo.
              </p>
              <UsernameForm username={state.ownerUsername} reload={reload} showToast={showToast} />
              <PasswordForm username={state.ownerUsername} showToast={showToast} />
            </>
          ) : (
            <>
              <p className="mb-4 mt-3 text-[14.5px] font-semibold leading-relaxed text-[#6b5d5d]">
                Pehle abhi wale username aur password se Login karo, phir naya rakhne ko milega.
              </p>
              <LoginForm onLoggedIn={reload} button="gradient" />
            </>
          )}
          <button
            type="button"
            onClick={close}
            className="mt-5 min-h-[60px] w-full rounded-2xl border-2 border-black bg-white px-3 py-4 text-[16px] font-extrabold text-black active:scale-[.98]"
          >
            Band Karo
          </button>
        </div>
      </div>
    </div>
  );
}
