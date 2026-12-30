export const LOGO_STYLES = {
  purple: {
    bg: 'radial-gradient(circle at 35% 30%,#7c3aed,#2e1065 72%)',
    ring: '#d946ef',
    label: 'Purple Logo',
  },
  blue: {
    bg: 'radial-gradient(circle at 35% 30%,#38bdf8,#073a9e 72%)',
    ring: '#2563eb',
    label: 'Blue Logo',
  },
  red: {
    bg: 'radial-gradient(circle at 35% 30%,#f87171,#991b1b 72%)',
    ring: '#ef4444',
    label: 'Red Logo',
  },
  green: {
    bg: 'radial-gradient(circle at 35% 30%,#4ade80,#065f46 72%)',
    ring: '#22c55e',
    label: 'Green Logo',
  },
  black: {
    bg: 'radial-gradient(circle at 35% 30%,#475569,#020617 72%)',
    ring: '#f59e0b',
    label: 'Black-Gold Logo',
  },
};
export function ShopLogo({ logoKey, shopName, size = 52, offsetX = 0, offsetY = 0 }) {
  let u = LOGO_STYLES[logoKey] ?? LOGO_STYLES.purple,
    o = shopName.trim() || 'Mobile Shop',
    a = Math.max(4.5, size * (o.length > 22 ? 0.082 : o.length > 16 ? 0.095 : o.length > 10 ? 0.11 : 0.125)),
    c = Math.max(-12, Math.min(12, offsetX)),
    m = Math.max(-12, Math.min(12, offsetY));
  return (
    <span
      className="relative grid shrink-0 place-items-center overflow-hidden rounded-full text-center text-white"
      style={{
        width: size,
        height: size,
        background: u.bg,
        boxShadow: `inset 0 0 0 2px ${u.ring}, 0 4px 12px rgba(10,31,68,.25)`,
      }}
    >
      <span
        className="leading-none"
        style={{
          width: size * 0.8,
          transform: `translate(${c}%, ${m}%)`,
        }}
      >
        <span
          className="block font-extrabold uppercase leading-[1.1] tracking-wide [overflow-wrap:anywhere]"
          style={{
            fontSize: a,
          }}
        >
          {o}
        </span>
        <span
          className="mt-0.5 block font-extrabold italic leading-none"
          style={{
            fontSize: size * (o.length > 16 ? 0.19 : 0.24),
          }}
        >
          5G
        </span>
        <span
          className="mt-0.5 block font-bold uppercase leading-[1.1] text-white/80"
          style={{
            fontSize: Math.max(4, size * 0.085),
            letterSpacing: '0.12em',
          }}
        >
          Mobile Shop
        </span>
      </span>
    </span>
  );
}
