export const BANNER_DESIGNS = {
  'auto-phones': {
    emoji: '📱',
    gradient: 'linear-gradient(100deg,#041e52,#073a9e 55%,#0b5cff 120%)',
    label: '📱 Mobiles wala design',
  },
  'auto-earbuds': {
    emoji: '🎧',
    gradient: 'linear-gradient(100deg,#4c1d95,#7c3aed 55%,#db2777 120%)',
    label: '🎧 Earbuds wala design',
  },
  'auto-watch': {
    emoji: '⌚',
    gradient: 'linear-gradient(100deg,#082f49,#0369a1 55%,#06b6d4 120%)',
    label: '⌚ Smart Watch / Charger wala design',
  },
  'auto-accessories': {
    emoji: '🎒',
    gradient: 'linear-gradient(100deg,#7c2d12,#ea580c 55%,#f59e0b 120%)',
    label: '🎒 Accessories wala design',
  },
  'auto-repair': {
    emoji: '🔧',
    gradient: 'linear-gradient(100deg,#052e16,#047857 55%,#22c55e 120%)',
    label: '🔧 Repair wala design',
  },
  'auto-sale': {
    emoji: '🎉',
    gradient: 'linear-gradient(100deg,#881337,#e11d48 55%,#f97316 120%)',
    label: '🎉 Sale / Offer wala design',
  },
};
export const BANNER_KEYWORDS = [
  ['auto-earbuds', ['earbud', 'airbud', 'buds', 'earphone', 'headphone', 'neckband', 'ईयरबड', 'एयरबड']],
  ['auto-watch', ['smartwatch', 'smart watch', 'watch', 'ghadi', 'घड़ी', 'charger', 'charging', 'चार्जर']],
  ['auto-repair', ['repair', 'screen', 'display', 'toot', 'रिपेयर', 'स्क्रीन', 'डिस्प्ले']],
  ['auto-accessories', ['accessor', 'cover', 'cable', 'tempered', 'एक्सेसरी', 'कवर']],
  [
    'auto-phones',
    [
      'phone',
      'mobile',
      'smartphone',
      'realme',
      'samsung',
      'vivo',
      'oppo',
      'iphone',
      'apple',
      'redmi',
      'xiaomi',
      'poco',
      'oneplus',
      'motorola',
      'infinix',
      'tecno',
      'itel',
      'nokia',
      '5g',
      'मोबाइल',
      'फोन',
    ],
  ],
  [
    'auto-sale',
    [
      'sale',
      'offer',
      'festival',
      'discount',
      'exchange',
      'emi',
      'dhamaka',
      'bachat',
      'सेल',
      'ऑफर',
      'डिस्काउंट',
      'त्योहार',
    ],
  ],
];
export function pickBannerDesign(e, n, t) {
  let l = [
      [e.toLowerCase(), 3],
      [t.toLowerCase(), 2],
      [n.toLowerCase(), 1],
    ],
    r = 'auto-phones',
    u = 0;
  for (let [o, a] of BANNER_KEYWORDS) {
    let c = 0;
    for (let [m, g] of l) for (let _ of a) if (m.includes(_)) c += g;
    if (c > u) ((u = c), (r = o));
  }
  return r;
}
export const bannerPhoto = (e) =>
  e === 'auto-phones' || e === 'auto-sale' ? '/img/banner-phones.webp' : '/img/banner-accessories.webp';
