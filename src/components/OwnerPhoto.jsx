export const OWNER_PHOTOS = {
  businessman: {
    label: 'Businessman',
    emoji: '👨‍💼',
    bg: '#3a3f47',
  },
  man: {
    label: 'Aadmi',
    emoji: '👨',
    bg: 'linear-gradient(150deg,#38bdf8,#1d4ed8)',
  },
  woman: {
    label: 'Businesswoman',
    emoji: '👩‍💼',
    bg: 'linear-gradient(150deg,#f472b6,#9333ea)',
  },
  person: {
    label: 'Person',
    emoji: '🧑',
    bg: 'linear-gradient(150deg,#2dd4bf,#047857)',
  },
  cool: {
    label: 'Cool Style',
    emoji: '😎',
    bg: 'linear-gradient(150deg,#fbbf24,#ea580c)',
  },
  beard: {
    label: 'Daadhi Wala',
    emoji: '🧔',
    bg: 'linear-gradient(150deg,#64748b,#1e293b)',
  },
  shop: {
    label: 'Dukaan',
    emoji: '🏪',
    bg: 'linear-gradient(150deg,#4ade80,#15803d)',
  },
  mobile: {
    label: 'Mobile',
    emoji: '📱',
    bg: 'linear-gradient(150deg,#a78bfa,#2563eb)',
  },
  initial: {
    label: 'Naam ka Akshar',
    emoji: '',
    bg: 'linear-gradient(150deg,#f87171,#7c3aed)',
  },
};
export function OwnerPhoto({ photoKey, ownerName, size = 112 }) {
  let l = OWNER_PHOTOS[photoKey] ?? OWNER_PHOTOS.businessman,
    r = (ownerName.trim()[0] ?? 'A').toUpperCase();
  return (
    <span
      className="grid shrink-0 place-items-center overflow-hidden rounded-full text-white ring-4 ring-white"
      style={{
        width: size,
        height: size,
        background: l.bg,
        fontSize: l.emoji ? size * 0.46 : size * 0.44,
        fontWeight: 800,
        lineHeight: 1,
      }}
    >
      {l.emoji || r}
    </span>
  );
}
