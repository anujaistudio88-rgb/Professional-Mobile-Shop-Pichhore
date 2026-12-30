import {
  CableIcon,
  HeadphonesIcon,
  PlugZapIcon,
  ShoppingBagIcon,
  SpeakerIcon,
  WatchIcon,
} from 'lucide-react';

export const PHONE_GRADIENTS = {
  blue: 'linear-gradient(158deg,#6ec1f5 0%,#2b7de0 30%,#0f55b8 62%,#0a3d8a 100%)',
  black: 'linear-gradient(158deg,#4a4f57 0%,#17191d 34%,#050607 68%,#22262c 100%)',
  green: 'linear-gradient(158deg,#8fb59a 0%,#5d8a6e 34%,#3d6650 68%,#2c4f3c 100%)',
  purple: 'linear-gradient(158deg,#e3ccfb 0%,#c39bf2 34%,#a678e8 68%,#8a5cd6 100%)',
  'css-dark': 'linear-gradient(158deg,#565d68 0%,#23272e 34%,#0b0d10 68%,#2b3038 100%)',
  'css-white': 'linear-gradient(158deg,#fffdf4 0%,#f7ecd2 36%,#ecd9ae 70%,#dfc48f 100%)',
  'css-light': 'linear-gradient(158deg,#e2eefb 0%,#b4cfea 34%,#8fb2d9 68%,#7398c2 100%)',
};
export const PHONE_PHOTOS = {
  'samsung-a35': {
    imageKey: 'css-dark',
    rail: '/img/phones/samsung-a35-rail.webp',
    large: '/img/phones/samsung-a35-large.webp',
    card: '/img/phones/samsung-a35-card.webp',
  },
  'vivo-y200': {
    imageKey: 'blue',
    rail: '/img/phones/vivo-y200-rail.webp',
    large: '/img/phones/vivo-y200-large.webp',
    card: '/img/phones/vivo-y200-card.webp',
  },
  'oppo-a79': {
    imageKey: 'green',
    rail: '/img/phones/oppo-a79-rail.webp',
    large: '/img/phones/oppo-a79-large.webp',
    card: '/img/phones/oppo-a79-card.webp',
  },
  'realme-12': {
    imageKey: 'css-white',
    rail: '/img/phones/realme-12-rail.webp',
    large: '/img/phones/realme-12-large.webp',
    card: '/img/phones/realme-12-card.webp',
  },
  'oppo-f25': {
    imageKey: 'purple',
    rail: '/img/phones/oppo-f25-rail.webp',
    large: '/img/phones/oppo-f25-large.webp',
    card: '/img/phones/oppo-f25-card.webp',
  },
  'iphone-13': {
    imageKey: 'black',
    rail: '/img/phones/iphone-13-rail.webp',
    large: '/img/phones/iphone-13-large.webp',
    card: '/img/phones/iphone-13-card.webp',
  },
  'samsung-m35': {
    imageKey: 'css-light',
    rail: '/img/phones/samsung-m35-rail.webp',
    large: '/img/phones/samsung-m35-large.webp',
    card: '/img/phones/samsung-m35-card.webp',
  },
};
export const getPhonePhoto = (e) => {
  let n = PHONE_PHOTOS[e.id];
  return n && n.imageKey === e.imageKey ? n : null;
};
export function PhonePhoto({ src, alt, large }) {
  return (
    <span
      className={`relative block shrink-0 overflow-hidden ${large ? 'h-[252px] w-[124px] rounded-[22px]' : 'h-[104px] w-[48px] rounded-[10px]'}`}
    >
      <img
        src={src}
        alt={alt}
        draggable={false}
        className="mix-blend-multiply absolute left-1/2 top-1/2 h-full w-full max-w-none object-cover"
        style={{
          transform: 'translate(-50%, -50%) scale(1.4)',
        }}
      />
    </span>
  );
}
export function PhoneIllustration({ product, large }) {
  let t = product.imageKey === 'css-white',
    l = product.brand.toLowerCase(),
    r =
      l.includes('second') || l.includes('apple') || product.imageKey === 'black'
        ? 'triangle'
        : product.imageKey === 'green'
          ? 'pill'
          : product.imageKey === 'blue' || product.imageKey === 'purple'
            ? 'square'
            : 'triple',
    u = large ? 32 : 13,
    o = (m, g) => (
      <span
        key={g}
        className="relative block shrink-0 rounded-full"
        style={{
          width: m,
          height: m,
          background: 'radial-gradient(circle at 36% 32%, #a5d3fc 0 7%, #2b4a73 22%, #0a1220 52%, #000 100%)',
          boxShadow:
            '0 0 0 2px rgba(255,255,255,.30), 0 0 0 3.5px rgba(0,0,0,.30), inset 0 0 7px rgba(125,211,252,.55), 0 3px 7px rgba(0,0,0,.45)',
        }}
      >
        <span
          className="absolute rounded-full bg-white/90"
          style={{
            left: m * 0.22,
            top: m * 0.15,
            width: Math.max(2, m * 0.18),
            height: Math.max(2, m * 0.18),
          }}
        />
        <span
          className="absolute rounded-full bg-cyan-200/70"
          style={{
            right: m * 0.2,
            bottom: m * 0.18,
            width: Math.max(1.5, m * 0.12),
            height: Math.max(1.5, m * 0.12),
          }}
        />
      </span>
    ),
    a = `absolute ${large ? 'left-[9px] top-[9px] rounded-[15px] p-[6px]' : 'left-[4px] top-[4px] rounded-[7px] p-[3px]'}`,
    c = {
      background: t ? 'rgba(255,255,255,.5)' : 'rgba(0,0,0,.20)',
      boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.35), 0 4px 10px rgba(0,0,0,.22)',
    };
  return (
    <div className={`relative mx-auto shrink-0 ${large ? 'h-[236px] w-[112px]' : 'h-[104px] w-[48px]'}`}>
      <span
        className={`absolute -right-[2px] rounded bg-slate-500/70 ${large ? 'top-[52px] h-[34px] w-[2.5px]' : 'top-[22px] h-[15px] w-[2px]'}`}
      />
      <span
        className={`absolute -right-[2px] rounded bg-slate-500/70 ${large ? 'top-[92px] h-[20px] w-[2.5px]' : 'top-[40px] h-[9px] w-[2px]'}`}
      />
      <div
        className={`relative h-full w-full overflow-hidden ${large ? 'rounded-[22px]' : 'rounded-[10px]'}`}
        style={{
          background: PHONE_GRADIENTS[product.imageKey] ?? PHONE_GRADIENTS['css-dark'],
          boxShadow:
            'inset 0 0 0 1.5px rgba(255,255,255,.28), inset 0 0 0 3px rgba(0,0,0,.16), inset -10px 0 18px rgba(0,0,0,.22), inset 8px 0 14px rgba(255,255,255,.14), 0 16px 26px rgba(10,31,68,.32)',
        }}
      >
        <span
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(112deg, rgba(255,255,255,.5) 0%, rgba(255,255,255,.14) 26%, transparent 46%, rgba(255,255,255,.16) 78%, transparent 92%)',
          }}
        />
        <span
          className="pointer-events-none absolute inset-x-0 top-0 h-[16%]"
          style={{
            background: 'linear-gradient(180deg, rgba(255,255,255,.28), transparent)',
          }}
        />
        {r === 'triple' && (
          <div
            className={`absolute flex flex-col ${large ? 'left-[11px] top-[11px] gap-[7px]' : 'left-[5px] top-[5px] gap-[3px]'}`}
          >
            {[0, 1, 2].map((m) => o(u, m))}
          </div>
        )}
        {r === 'pill' && (
          <div
            className={a}
            style={{
              ...c,
              borderRadius: 999,
            }}
          >
            <div className={`flex flex-col items-center ${large ? 'gap-[6px]' : 'gap-[2.5px]'}`}>
              {[0, 1].map((m) => o(u * 0.92, m))}
            </div>
          </div>
        )}
        {r === 'square' && (
          <div className={a} style={c}>
            <div
              className="relative"
              style={{
                width: u * 1.9,
                height: u * 1.9,
              }}
            >
              <span className="absolute left-0 top-0">{o(u * 0.95)}</span>
              <span className="absolute bottom-0 left-0">{o(u * 0.95)}</span>
              <span
                className="absolute right-[8%] top-[12%] rounded-full bg-amber-100"
                style={{
                  width: u * 0.3,
                  height: u * 0.3,
                  boxShadow: '0 0 7px 2px rgba(254,243,199,.8)',
                }}
              />
              <span
                className="absolute bottom-[10%] right-[8%] rounded-full bg-white/35"
                style={{
                  width: u * 0.34,
                  height: u * 0.34,
                  boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.5)',
                }}
              />
            </div>
          </div>
        )}
        {r === 'triangle' && (
          <div className={a} style={c}>
            <div
              className="relative"
              style={{
                width: u * 1.95,
                height: u * 1.95,
              }}
            >
              <span className="absolute left-0 top-0">{o(u * 0.92)}</span>
              <span className="absolute bottom-0 left-0">{o(u * 0.92)}</span>
              <span className="absolute right-0 top-1/2 -translate-y-1/2">{o(u * 0.92)}</span>
            </div>
          </div>
        )}
        <span
          className={`absolute rounded-full bg-amber-100 ${r === 'triple' ? '' : 'hidden'} ${large ? 'right-[14px] top-[16px] h-[9px] w-[9px]' : 'right-[6px] top-[7px] h-[4px] w-[4px]'}`}
          style={{
            boxShadow: '0 0 8px 2px rgba(254,243,199,.85), inset 0 0 0 1px rgba(0,0,0,.18)',
          }}
        />
        <span
          className={`absolute left-1/2 w-full -translate-x-1/2 px-0.5 text-center font-bold uppercase leading-tight ${large ? 'bottom-5 text-[9px] tracking-[.24em]' : 'bottom-[7px] text-[4.5px] tracking-[.16em]'} ${t ? 'text-[#8a7a4a]' : 'text-white/80'}`}
          style={{
            textShadow: t ? 'none' : '0 1px 3px rgba(0,0,0,.35)',
          }}
        >
          {product.brand}
        </span>
      </div>
    </div>
  );
}
export function ProductImage({ product, size }) {
   if (product.imageKey?.startsWith('data:[STRIPPED])) {
    const cls = size === 'card' ? 'h-[130px] w-full' : size === 'large' ? 'h-[252px] w-[190px] rounded-[22px]' : 'h-[104px] w-[72px] rounded-[12px]';
    return (
      <div className={`grid ${cls} shrink-0 place-items-center overflow-hidden bg-white`}>
        <img src={product.imageKey} alt={product.name} draggable={false} className="h-full w-full object-contain" />
      </div>
    );
} let t = getPhonePhoto(product);
  if (t) {
    if (size === 'card')
      return (
        <div className="grid h-[130px] w-full place-items-center overflow-hidden bg-white py-1">
          <div className="scale-[1.18]">
            <PhonePhoto src={t.card} alt={product.name} />
          </div>
        </div>
      );
    return size === 'large' ? (
      <div className="floaty">
        <PhonePhoto src={t.large} alt={product.name} large />
      </div>
    ) : (
      <PhonePhoto src={t.rail} alt={product.name} />
    );
  }
  if (product.imageKey.startsWith('icon-')) {
    let Icon =
        product.imageKey === 'icon-speaker'
          ? SpeakerIcon
          : product.imageKey === 'icon-watch'
            ? WatchIcon
            : product.imageKey === 'icon-datacable'
              ? CableIcon
              : product.imageKey === 'icon-accessories'
                ? ShoppingBagIcon
                : product.imageKey === 'icon-charger'
                  ? PlugZapIcon
                  : HeadphonesIcon,
      r =
        product.imageKey === 'icon-speaker'
          ? 'from-amber-100 to-orange-50'
          : product.imageKey === 'icon-watch'
            ? 'from-violet-100 to-blue-50'
            : product.imageKey === 'icon-datacable'
              ? 'from-sky-100 to-blue-50'
              : product.imageKey === 'icon-accessories'
                ? 'from-amber-100 to-yellow-50'
                : product.imageKey === 'icon-charger'
                  ? 'from-emerald-100 to-teal-50'
                  : 'from-rose-100 to-pink-50';
    return (
      <div
        className={`grid ${size === 'card' ? 'h-[130px] w-full' : size === 'large' ? 'h-[216px] w-[216px] rounded-[28px]' : 'h-[92px] w-[44px]'} place-items-center rounded-xl bg-gradient-to-br ${r}`}
      >
        <Icon
          className={`${size === 'card' ? 'h-16 w-16' : size === 'large' ? 'h-28 w-28' : 'h-7 w-7'} text-[var(--navy)]`}
          strokeWidth={1.4}
        />
      </div>
    );
  }
  if (size === 'card')
    return (
      <div className="grid h-[130px] w-full place-items-center bg-white py-2">
        <div className="scale-[1.25]">
          <PhoneIllustration product={product} />
        </div>
      </div>
    );
  return size === 'large' ? (
    <div className="floaty">
      <PhoneIllustration product={product} large />
    </div>
  ) : (
    <PhoneIllustration product={product} />
  );
}
