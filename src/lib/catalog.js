export const HOME_BRANDS = ['All', 'Samsung', 'Vivo', 'Realme', 'Oppo', 'Second Hand'];
export const SHOP_CATEGORIES = [
  'All',
  'Mobiles',
  'Earbuds',
  'Earphones',
  'Chargers',
  'Datacable',
  'Watches',
  'Speakers',
  'Second Hand',
  'Accessories',
  'Other',
];
export const PHOTO_OPTIONS = [
  ['blue', 'Blue Phone Design'],
  ['green', 'Green Phone Design'],
  ['purple', 'Purple Phone Design'],
  ['black', 'Black Phone Design'],
  ['css-dark', 'Dark Phone Design'],
  ['css-white', 'White Phone Design'],
  ['css-light', 'Light Blue Design'],
  ['icon-earbuds', 'Earbuds Icon'],
  ['icon-earphone', 'Earphone Icon'],
  ['icon-speaker', 'Speaker Icon'],
  ['icon-watch', 'Watch Icon'],
  ['icon-charger', 'Charger Icon'],
  ['icon-datacable', 'Datacable Icon'],
  ['icon-accessories', 'Accessories Icon'],
];
export const PHONE_PHOTO_OPTIONS = PHOTO_OPTIONS.filter(([e]) => !e.startsWith('icon-'));
export const MOBILE_BRANDS = [
  'Samsung',
  'Vivo',
  'Oppo',
  'Realme',
  'Redmi',
  'Poco',
  'OnePlus',
  'Motorola',
  'Infinix',
  'Tecno',
  'Itel',
  'Nokia',
  'Apple',
];
export const ACCESSORY_BRANDS = [
  'boAt',
  'Noise',
  'Realme',
  'Mi',
  'Portronics',
  'Zebronics',
  'pTron',
  'Ambrane',
  'URBN',
  'Samsung',
  'Vivo',
  'Oppo',
];
export const PRODUCT_CATEGORIES = [
  {
    key: 'mobile',
    label: 'Mobile',
    emoji: '📱',
    category: 'Mobiles',
    hint: 'Naya mobile phone',
    imageKey: 'blue',
    nameLabel: 'Mobile ka Naam',
    namePlaceholder: 'Jaise: Vivo Y300',
    companyPlaceholder: 'Jaise: Vivo, Samsung, Realme',
    companies: MOBILE_BRANDS,
    price: 9999,
    mrp: 12999,
    fields: [
      {
        key: 'ram',
        label: 'RAM',
        placeholder: 'Jaise: 8GB',
      },
      {
        key: 'storage',
        label: 'ROM / Storage',
        placeholder: 'Jaise: 128GB',
      },
      {
        key: 'battery',
        label: 'Battery',
        placeholder: 'Jaise: 5000mAh',
      },
      {
        key: 'display',
        label: 'Display',
        placeholder: 'Jaise: 6.67 inch, 120Hz',
        optional: true,
      },
      {
        key: 'camera',
        label: 'Camera',
        placeholder: 'Jaise: 50MP + 8MP Selfie',
        optional: true,
      },
    ],
  },
  {
    key: 'second-hand',
    label: 'Second Hand Phone',
    emoji: '🔄',
    category: 'Second Hand',
    hint: 'Purana phone, check kiya hua',
    imageKey: 'css-dark',
    nameLabel: 'Mobile ka Naam',
    namePlaceholder: 'Jaise: Realme C35',
    companyPlaceholder: 'Jaise: Realme, Vivo, Samsung',
    companies: MOBILE_BRANDS,
    price: 5999,
    mrp: 7999,
    fields: [
      {
        key: 'ram',
        label: 'RAM',
        placeholder: 'Jaise: 4GB',
      },
      {
        key: 'storage',
        label: 'ROM / Storage',
        placeholder: 'Jaise: 64GB',
      },
      {
        key: 'battery',
        label: 'Battery',
        placeholder: 'Jaise: 5000mAh',
      },
      {
        key: 'condition',
        label: 'Condition Kaisi Hai',
        placeholder: 'Jaise: Ekdum saaf, koi kharabi nahi',
      },
      {
        key: 'age',
        label: 'Kitna Purana Hai',
        placeholder: 'Jaise: 1 saal purana',
        optional: true,
      },
      {
        key: 'warranty',
        label: 'Dukaan ki Warranty',
        placeholder: 'Jaise: 7 din checking warranty',
        optional: true,
      },
    ],
  },
  {
    key: 'earbuds',
    label: 'Earbuds',
    emoji: '🎧',
    category: 'Earbuds',
    hint: 'Wireless earbuds / Airbuds',
    imageKey: 'icon-earbuds',
    nameLabel: 'Earbuds ka Naam',
    namePlaceholder: 'Jaise: boAt Airdopes 141',
    companyPlaceholder: 'Jaise: boAt, Noise, Realme',
    companies: ACCESSORY_BRANDS,
    price: 999,
    mrp: 1999,
    fields: [
      {
        key: 'bluetooth',
        label: 'Bluetooth',
        placeholder: 'Jaise: Bluetooth 5.3',
      },
      {
        key: 'playTime',
        label: 'Play Time',
        placeholder: 'Jaise: Ek baar charge me 6 ghante',
      },
      {
        key: 'chargingTime',
        label: 'Charging Time',
        placeholder: 'Jaise: 1 ghante me full charge',
      },
      {
        key: 'totalBackup',
        label: 'Case ke saath Total Backup',
        placeholder: 'Jaise: Case mila ke 42 ghante',
        optional: true,
      },
      {
        key: 'water',
        label: 'Water Resistance',
        placeholder: 'Jaise: IPX5, paseene se kharab nahi',
        optional: true,
      },
      {
        key: 'warranty',
        label: 'Warranty',
        placeholder: 'Jaise: 1 saal warranty',
        optional: true,
      },
    ],
  },
  {
    key: 'earphone',
    label: 'Earphone',
    emoji: '🎵',
    category: 'Earphones',
    hint: 'Wired / Neckband earphone',
    imageKey: 'icon-earphone',
    nameLabel: 'Earphone ka Naam',
    namePlaceholder: 'Jaise: boAt BassHeads 100',
    companyPlaceholder: 'Jaise: boAt, Realme, Mi',
    companies: ACCESSORY_BRANDS,
    price: 499,
    mrp: 999,
    fields: [
      {
        key: 'type',
        label: 'Type',
        placeholder: 'Jaise: Wired / Neckband / Bluetooth',
      },
      {
        key: 'bluetooth',
        label: 'Bluetooth',
        placeholder: 'Jaise: Bluetooth 5.0',
        optional: true,
      },
      {
        key: 'playTime',
        label: 'Play Time',
        placeholder: 'Jaise: 30 ghante play time',
        optional: true,
      },
      {
        key: 'chargingTime',
        label: 'Charging Time',
        placeholder: 'Jaise: 45 min me full charge',
        optional: true,
      },
      {
        key: 'mic',
        label: 'Mic Hai Ya Nahi',
        placeholder: 'Jaise: Mic hai, call saaf aati hai',
      },
      {
        key: 'warranty',
        label: 'Warranty',
        placeholder: 'Jaise: 6 mahine warranty',
        optional: true,
      },
    ],
  },
  {
    key: 'charger',
    label: 'Charger',
    emoji: '🔌',
    category: 'Chargers',
    hint: 'Fast charger / Adapter',
    imageKey: 'icon-charger',
    nameLabel: 'Charger ka Naam',
    namePlaceholder: 'Jaise: 33W Fast Charger',
    companyPlaceholder: 'Jaise: Mi, Ambrane, Samsung',
    companies: ACCESSORY_BRANDS,
    price: 499,
    mrp: 999,
    fields: [
      {
        key: 'watt',
        label: 'Watt / Power',
        placeholder: 'Jaise: 33W Fast Charging',
      },
      {
        key: 'type',
        label: 'Charger Type',
        placeholder: 'Jaise: Type-C / USB Adapter',
      },
      {
        key: 'cable',
        label: 'Cable Sath Me Hai?',
        placeholder: 'Jaise: Haan, Type-C cable sath me',
      },
      {
        key: 'ports',
        label: 'Kitne Port Hain',
        placeholder: 'Jaise: 1 port / 2 port',
        optional: true,
      },
      {
        key: 'forPhone',
        label: 'Kis Phone Ke Liye',
        placeholder: 'Jaise: Sab Type-C phone ke liye',
        optional: true,
      },
      {
        key: 'warranty',
        label: 'Warranty',
        placeholder: 'Jaise: 6 mahine warranty',
        optional: true,
      },
    ],
  },
  {
    key: 'datacable',
    label: 'Datacable',
    emoji: '🔗',
    category: 'Datacable',
    hint: 'Charging / Data cable',
    imageKey: 'icon-datacable',
    nameLabel: 'Datacable ka Naam',
    namePlaceholder: 'Jaise: Type-C Fast Cable',
    companyPlaceholder: 'Jaise: Ambrane, Mi, Portronics',
    companies: ACCESSORY_BRANDS,
    price: 199,
    mrp: 399,
    fields: [
      {
        key: 'type',
        label: 'Cable Type',
        placeholder: 'Jaise: Type-C / Micro USB / iPhone',
      },
      {
        key: 'length',
        label: 'Length (Lambai)',
        placeholder: 'Jaise: 1 meter / 1.5 meter',
      },
      {
        key: 'fastCharging',
        label: 'Fast Charging Support',
        placeholder: 'Jaise: Haan, 65W tak fast charge',
      },
      {
        key: 'material',
        label: 'Material / Quality',
        placeholder: 'Jaise: Braided, jaldi tootti nahi',
        optional: true,
      },
      {
        key: 'warranty',
        label: 'Warranty',
        placeholder: 'Jaise: 6 mahine warranty',
        optional: true,
      },
    ],
  },
  {
    key: 'watch',
    label: 'Smart Watch',
    emoji: '⌚',
    category: 'Watches',
    hint: 'Calling wali smart watch',
    imageKey: 'icon-watch',
    nameLabel: 'Smart Watch ka Naam',
    namePlaceholder: 'Jaise: Noise ColorFit Pro',
    companyPlaceholder: 'Jaise: Noise, boAt, Fire-Boltt',
    companies: ['Noise', 'boAt', 'Fire-Boltt', 'Realme', 'Mi', 'Amazfit'],
    price: 1499,
    mrp: 2999,
    fields: [
      {
        key: 'display',
        label: 'Display',
        placeholder: 'Jaise: 1.85 inch bada display',
      },
      {
        key: 'calling',
        label: 'Bluetooth Calling',
        placeholder: 'Jaise: Haan, watch se call hoti hai',
      },
      {
        key: 'batteryBackup',
        label: 'Battery Backup',
        placeholder: 'Jaise: 7 din backup',
      },
      {
        key: 'chargingTime',
        label: 'Charging Time',
        placeholder: 'Jaise: 2 ghante me full charge',
      },
      {
        key: 'water',
        label: 'Water Resistance',
        placeholder: 'Jaise: IP67, baarish me chalegi',
        optional: true,
      },
      {
        key: 'warranty',
        label: 'Warranty',
        placeholder: 'Jaise: 1 saal warranty',
        optional: true,
      },
    ],
  },
  {
    key: 'speaker',
    label: 'Speaker',
    emoji: '🔊',
    category: 'Speakers',
    hint: 'Bluetooth speaker',
    imageKey: 'icon-speaker',
    nameLabel: 'Speaker ka Naam',
    namePlaceholder: 'Jaise: boAt Stone 350',
    companyPlaceholder: 'Jaise: boAt, Zebronics, Mi',
    companies: ACCESSORY_BRANDS,
    price: 999,
    mrp: 1999,
    fields: [
      {
        key: 'bluetooth',
        label: 'Bluetooth',
        placeholder: 'Jaise: Bluetooth 5.0',
      },
      {
        key: 'playTime',
        label: 'Play Time',
        placeholder: 'Jaise: 12 ghante play time',
      },
      {
        key: 'chargingTime',
        label: 'Charging Time',
        placeholder: 'Jaise: 2 ghante me full charge',
      },
      {
        key: 'watt',
        label: 'Sound / Watt',
        placeholder: 'Jaise: 10W, bass wala sound',
        optional: true,
      },
      {
        key: 'water',
        label: 'Water Resistance',
        placeholder: 'Jaise: IPX7, paani se kharab nahi',
        optional: true,
      },
      {
        key: 'warranty',
        label: 'Warranty',
        placeholder: 'Jaise: 1 saal warranty',
        optional: true,
      },
    ],
  },
  {
    key: 'accessories',
    label: 'Cover / Tempered',
    emoji: '🎒',
    category: 'Accessories',
    hint: 'Cover, tempered, holder etc.',
    imageKey: 'icon-accessories',
    nameLabel: 'Product ka Naam',
    namePlaceholder: 'Jaise: Vivo Y300 Back Cover',
    companyPlaceholder: 'Jaise: Company ka naam',
    companies: ACCESSORY_BRANDS,
    price: 299,
    mrp: 599,
    fields: [
      {
        key: 'forModel',
        label: 'Kis Model Ke Liye',
        placeholder: 'Jaise: Vivo Y300 ke liye',
      },
      {
        key: 'type',
        label: 'Type',
        placeholder: 'Jaise: Back Cover / Tempered Glass',
      },
      {
        key: 'quality',
        label: 'Quality / Material',
        placeholder: 'Jaise: Soft cover, girne par bachaega',
        optional: true,
      },
    ],
  },
  {
    key: 'other',
    label: 'Dusra Product',
    emoji: '📦',
    category: 'Other',
    hint: 'Jo upar nahi hai, wo yahan',
    imageKey: 'icon-accessories',
    nameLabel: 'Product ka Naam',
    namePlaceholder: 'Product ka naam likho',
    companyPlaceholder: 'Company ka naam likho',
    companies: ACCESSORY_BRANDS,
    price: 499,
    mrp: 999,
    fields: [
      {
        key: 'detail1',
        label: 'Khaas Jankari 1',
        placeholder: 'Customer ko jo batana hai',
        optional: true,
      },
      {
        key: 'detail2',
        label: 'Khaas Jankari 2',
        placeholder: 'Aur koi khaas baat',
        optional: true,
      },
      {
        key: 'warranty',
        label: 'Warranty',
        placeholder: 'Jaise: 6 mahine warranty',
        optional: true,
      },
    ],
  },
];
export const getCategory = (e) =>
  PRODUCT_CATEGORIES.find((n) => n.category === e) ?? PRODUCT_CATEGORIES[PRODUCT_CATEGORIES.length - 1];
export const getSpecValue = (e, n) =>
  n.key === 'ram'
    ? e.ram
    : n.key === 'storage'
      ? e.storage
      : n.key === 'battery'
        ? e.battery
        : (e.specs?.find((t) => t.label === n.label)?.value ?? '');
export const setSpecValue = (e, n, t) => {
  if (n.key === 'ram' || n.key === 'storage' || n.key === 'battery')
    return {
      ...e,
      [n.key]: t,
    };
  let l = [...(e.specs ?? [])],
    r = l.findIndex((u) => u.label === n.label);
  if (r >= 0)
    l[r] = {
      label: n.label,
      value: t,
    };
  else
    l.push({
      label: n.label,
      value: t,
    });
  return {
    ...e,
    specs: l,
  };
};
export const normalizeBrand = (e) => {
  let n = {
      samsung: 'Samsung',
      vivo: 'Vivo',
      oppo: 'Oppo',
      realme: 'Realme',
      redmi: 'Redmi',
      xiaomi: 'Xiaomi',
      poco: 'Poco',
      oneplus: 'OnePlus',
      motorola: 'Motorola',
      infinix: 'Infinix',
      tecno: 'Tecno',
      itel: 'Itel',
      nokia: 'Nokia',
      apple: 'Apple',
      iphone: 'Apple',
      boat: 'boAt',
      noise: 'Noise',
      mi: 'Mi',
    },
    t = e.trim();
  return n[t.toLowerCase()] ?? t;
};
