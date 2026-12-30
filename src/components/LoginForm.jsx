import { EyeIcon, EyeOffIcon } from 'lucide-react';
import { useId, useState } from 'react';
import { api, errorText } from '../lib/api.js';

const fieldClass =
  'w-full rounded-2xl border-2 bg-white px-4 py-3.5 text-[16px] font-semibold text-black outline-none placeholder:font-medium placeholder:text-[#98a2b3] focus:border-[var(--blue)] focus:ring-4 focus:ring-blue-100';

const BUTTON_STYLES = {
  gradient: {
    className: 'min-h-[62px] rounded-full text-[17px]',
    style: { background: 'linear-gradient(90deg,#2563eb,#9333ea,#db2777)' },
  },
  red: { className: 'min-h-[60px] rounded-2xl bg-[#d90429] text-[17px]' },
};

/** Username + password boxes, shared by every place that asks for the owner login. */
export function LoginForm({ onLoggedIn, onDark = false, button = 'red' }) {
  const id = useId();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [missing, setMissing] = useState({});
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    const empty = { username: !username.trim(), password: !password };
    setMissing(empty);
    setError('');
    if (empty.username || empty.password) {
      document.getElementById(`${id}-${empty.username ? 'username' : 'password'}`)?.focus();
      return;
    }
    setBusy(true);
    try {
      await api.login({ username, password });
      setPassword('');
      await onLoggedIn();
    } catch (failure) {
      setError(errorText(failure));
    }
    setBusy(false);
  };

  const labelClass = `mb-1.5 block text-[14px] font-extrabold ${onDark ? 'text-white' : 'text-[var(--navy)]'}`;
  const missingClass = `mt-1.5 text-[12.5px] font-bold ${onDark ? 'text-amber-200' : 'text-red-700'}`;
  const border = (isMissing) => (isMissing ? 'border-red-500' : 'border-slate-300');

  return (
    <form onSubmit={submit} noValidate className="text-left">
      <label htmlFor={`${id}-username`} className={labelClass}>
        👤 Username
      </label>
      <input
        id={`${id}-username`}
        name="username"
        type="text"
        value={username}
        onChange={(event) => {
          setUsername(event.target.value);
          setMissing((current) => ({ ...current, username: false }));
        }}
        placeholder="Yahan username likho"
        autoComplete="username"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        aria-invalid={!!missing.username}
        className={`${fieldClass} ${border(missing.username)}`}
      />
      {missing.username && <p className={missingClass}>Username ka dabba khali hai — username likho</p>}

      <label htmlFor={`${id}-password`} className={`mt-4 ${labelClass}`}>
        🔒 Password
      </label>
      <div className="relative">
        <input
          id={`${id}-password`}
          name="password"
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
            setMissing((current) => ({ ...current, password: false }));
          }}
          placeholder="Yahan password likho"
          autoComplete="current-password"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          aria-invalid={!!missing.password}
          className={`${fieldClass} pr-14 ${border(missing.password)}`}
        />
        <button
          type="button"
          aria-label={showPassword ? 'Password chhupao' : 'Password dikhao'}
          onClick={() => setShowPassword((shown) => !shown)}
          className="absolute inset-y-0 right-1 grid w-12 place-items-center text-slate-500 active:scale-90"
        >
          {showPassword ? <EyeOffIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
        </button>
      </div>
      {missing.password && <p className={missingClass}>Password ka dabba khali hai — password likho</p>}

      <button
        type="submit"
        disabled={busy}
        className={`mt-6 w-full px-4 py-4 font-extrabold text-white shadow-lg active:scale-[.98] disabled:opacity-60 ${BUTTON_STYLES[button].className}`}
        style={BUTTON_STYLES[button].style}
      >
        {busy ? 'Login check ho raha hai…' : 'Login'}
      </button>
      {error && (
        <p
          role="alert"
          className="pop mt-4 rounded-2xl bg-rose-100 px-4 py-3.5 text-[15px] font-semibold leading-relaxed text-red-800"
        >
          {error}
        </p>
      )}
    </form>
  );
}
