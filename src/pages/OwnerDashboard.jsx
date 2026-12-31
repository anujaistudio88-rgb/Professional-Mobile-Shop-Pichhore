const pickPhotos=(cb,cam,one)=>{const i=document.createElement('input');i.type='file';i.accept='image/*';if(!one)i.multiple=true;if(cam)i.setAttribute('capture','environment');i.onchange=async()=>{const fs=[...(i.files||[])].slice(0,one?1:4);const out=[];for(const f of fs){try{const u=URL.createObjectURL(f);const im=await new Promise((r,j)=>{const x=new Image();x.onload=()=>r(x);x.onerror=j;x.src=u});let w=im.width,h=im.height;const m=one?520:320;const s=Math.min(1,m/Math.max(w,h));w=Math.max(1,Math.round(w*s));h=Math.max(1,Math.round(h*s));let d='';for(let q=0.42;q>=0.18;q-=0.08){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,w,h);g.drawImage(im,0,0,w,h);d=c.toDataURL('image/jpeg',q);if(d.length<42000)break;w=Math.round(w*0.8);h=Math.round(h*0.8)}URL.revokeObjectURL(u);out.push(d)}catch(e){}}if(out.length)cb(one?out[0]:out)};i.click()};
const pickPhoto=(cb,cam)=>pickPhotos(cb,cam,1);
const pickPhotosPurana=(cb,cam)=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.multiple=true;if(cam)i.capture='environment';i.onchange=()=>{[...i.files].slice(0,4).forEach(f=>{const img=new Image();img.onload=()=>{const s=Math.min(1,360/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.width*s));c.height=Math.max(1,Math.round(img.height*s));const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',0.45));};img.src=URL.createObjectURL(f);});};i.click();};
const pickPhotoPurana = (cb) => { const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.onchange = () => { const f = i.files && i.files[0]; if (!f) return; const img = new Image(); img.onload = () => { const s = Math.min(1, 700 / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); cb(c.toDataURL('image/jpeg', 0.72)); }; img.src = URL.createObjectURL(f); }; i.click(); };
import { BannerPreview } from '../components/Banner.jsx';
import { ChatQaEditor } from '../components/ChatQaEditor.jsx';
import { OWNER_PHOTOS, OwnerPhoto } from '../components/OwnerPhoto.jsx';
import { ProductImage } from '../components/ProductImage.jsx';
import { LOGO_STYLES, ShopLogo } from '../components/ShopLogo.jsx';
import { api } from '../lib/api.js';
import { bannerPhoto, pickBannerDesign } from '../lib/banners.js';
import {
  PHONE_PHOTO_OPTIONS,
  PHOTO_OPTIONS,
  PRODUCT_CATEGORIES,
  getCategory,
  getSpecValue,
  normalizeBrand,
  setSpecValue,
} from '../lib/catalog.js';
import { formatPrice, scrollIntoViewOnce, socialLink } from '../lib/format.js';
import { inputClass, labelClass } from '../lib/styles.js';
import { LockIcon, PencilIcon, PlusIcon, Trash2Icon, XIcon } from 'lucide-react';
import { useRef, useState } from 'react';

export function OwnerDashboard({ state, showToast, reload }) {
  let [settings, setSettings] = useState(state.settings),
    [productDraft, setProductDraft] = useState(null),
    [bannerDraft, setBannerDraft] = useState(null),
    [offerDraft, setOfferDraft] = useState(null),
    [_, E] = useState(false),
    [k, w] = useState(false),
    [$, M] = useState([]),
    [d, v] = useState(false),
    [h, S] = useState([]),
    emptyProduct = (p) => ({
      id: `p-${Date.now()}`,
      name: '',
      brand: '',
      category: p.category,
      sub: '',
      price: p.price,
      mrp: p.price,
      ram: '',
      storage: '',
      battery: '',
      badge: 'NEW',
      imageKey: '',
      details: '',
      videoUrl: '',
      galleryKeys: [],
      reviewPhotoKeys: [],
      reviewVideoUrls: [],
      specs: [],
    }),
    startProduct = (p) => {
      if ((E(false), productDraft && !state.products.some((V) => V.id === productDraft.id))) {
        let V = [
          ...new Set(
            [productDraft.imageKey, ...productDraft.galleryKeys].filter((X) =>
              PHOTO_OPTIONS.some(([J]) => J === X),
            ),
          ),
        ];
        setProductDraft({
          ...emptyProduct(p),
          id: productDraft.id,
          name: productDraft.name,
          brand: productDraft.brand,
          price: productDraft.price,
          mrp: productDraft.price,
          badge: productDraft.badge,
          sub: productDraft.sub,
          details: productDraft.details,
          reviewPhotoKeys: productDraft.reviewPhotoKeys,
          imageKey: V[0] ?? '',
          galleryKeys: V.slice(1),
        });
      } else setProductDraft(emptyProduct(p));
    },
    emptyBanner = () => ({
      id: `b-${Date.now()}`,
      title: '',
      subtitle: '',
      tag: 'NEW OFFER',
      imageKey: 'auto-phones',
    }),
    [Z, O] = useState(''),
    [N, Y] = useState(''),
    [s, Ce] = useState(false),
    [An, dn] = useState(false),
    [je, vn] = useState(''),
    [Jn, mn] = useState(''),
    [Me, pt] = useState(false),
    [Tn, He] = useState(false),
    Kn = useRef(null),
    saveShopSettings = async (p = 'all', V = settings) => {
      if (!V.shopName.trim()) return (showToast('Shop ka naam likho, phir Save dabao'), false);
      if (!V.ownerName.trim()) return (showToast('Owner ka naam bhi likho, warna Save nahi hoga'), false);
      let X = V.phone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');
      if (!/^[6-9]\d{9}$/.test(X))
        return (showToast('Sahi 10-digit mobile number dalo, phir Save dabao'), false);
      if (/\s/.test(V.instagramUrl.trim()) || /\s/.test(V.youtubeUrl.trim()))
        return (
          showToast('Instagram / YouTube link me khaali jagah (space) nahi honi chahiye — sahi link dalo'),
          false
        );
      let J = socialLink(V.instagramUrl, 'instagram'),
        he = socialLink(V.youtubeUrl, 'youtube');
      try {
        if (
          (await api.saveSettings({
            ...V,
            phone: X,
            logoSize: V.logoSize ?? 46,
            logoOffsetX: Math.round(V.logoOffsetX ?? 0),
            logoOffsetY: Math.round(V.logoOffsetY ?? 0),
            ownerPhotoKey: V.ownerPhotoKey || 'businessman',
            instagramUrl: J,
            youtubeUrl: he,
          }),
          setSettings((G) => ({
            ...G,
            instagramUrl: J,
            youtubeUrl: he,
          })),
          await reload(),
          p === 'logo')
        )
          (Y('Logo Lag Gaya ✅ Upar header ke gol circle me bhi yahi logo dikhega'),
            showToast('Logo Lag Gaya ✅ Header me bhi yahi dikhega'));
        else if (p === 'photo')
          (vn('Owner Photo Lag Gayi ✅ Profile me naam ke upar wale gol circle me yahi photo dikhegi'),
            showToast('Owner Photo Lag Gayi ✅ Naam ke upar wale circle me dikhegi'));
        else if (p === 'social')
          (mn(
            'Link Save Ho Gaye ✅ Ab Profile me Instagram par click karne se tumhari Instagram profile, YouTube par click karne se tumhara channel aur WhatsApp par click karne se tumhari WhatsApp chat khulegi',
          ),
            showToast('Instagram / YouTube link save ho gaye ✅'));
        else
          (O('Save Ho Gaya ✅ Naya naam header, chatbot, Profile — har jagah dikhne lagega'),
            showToast('Save ho gaya ✅ Naya naam header, chatbot — har jagah dikhne lagega'));
        return true;
      } catch {
        return (showToast('Save nahi hua — phir try karo'), false);
      }
    },
    saveOwnerPhoto = async (p) => {
      let V = settings,
        X = {
          ...settings,
          ownerPhotoKey: p,
        };
      if ((setSettings(X), vn(''), pt(true), !(await saveShopSettings('photo', X)))) setSettings(V);
      pt(false);
    },
    saveLogo = async (p) => {
      let V = settings,
        X = {
          ...settings,
          logoKey: p,
        };
      if ((setSettings(X), Y(''), He(true), !(await saveShopSettings('logo', X)))) setSettings(V);
      He(false);
    },
    saveOffer = async () => {
      if (!offerDraft || !offerDraft.title.trim()) {
        showToast('Offer ka naam likho');
        return;
      }
      try {
        (await api.saveRepairOffer(offerDraft),
          setOfferDraft(null),
          showToast('Repair offer save ho gaya — Repair tab me dikhega ✅'),
          reload());
      } catch {
        showToast('Save nahi hua');
      }
    },
    saveProduct = async () => {
      if (!productDraft) return;
      let p = getCategory(productDraft.category);
      if (!productDraft.name.trim()) {
        showToast(`${p.nameLabel} likho, phir Save dabao`);
        return;
      }
      if (!productDraft.brand.trim()) {
        showToast('Company ka naam likho, phir Save dabao');
        return;
      }
      let V = p.fields
          .map((he) => ({
            label: he.label,
            value: getSpecValue(productDraft, he).trim(),
          }))
          .filter((he) => he.value),
        X = (he) =>
          p.fields.some((G) => G.key === he)
            ? getSpecValue(
                productDraft,
                p.fields.find((G) => G.key === he),
              ).trim()
            : '',
        J = {
          ...productDraft,
          mrp: productDraft.price,
          brand: normalizeBrand(productDraft.brand),
          sub:
            productDraft.sub.trim() ||
            V.slice(0, 3)
              .map((he) => he.value)
              .join(' • '),
          ram: X('ram'),
          storage: X('storage'),
          battery: X('battery'),
          imageKey: productDraft.imageKey || p.imageKey,
          galleryKeys: productDraft.galleryKeys.filter(
            (he) => he && he !== (productDraft.imageKey || p.imageKey),
          ),
          specs: V,
          details: productDraft.details.trim(),
          reviewPhotoKeys: (productDraft.reviewPhotoKeys ?? []).slice(0, 12),
        };
      try {
        (await api.saveProduct(J),
          setProductDraft(null),
          showToast(
            (p.category === 'Mobiles' || p.category === 'Second Hand'
              ? `${J.name} save ho gaya ✅ Home wali rail me side scroll karne par dikhega, Shop by Brand me ${J.brand} chunne par bhi wahi aayega aur rail me No.1 wali photo hi dikhegi, photo ka background gayab — sirf phone safed (white) background par dikhega`
              : `${J.name} save ho gaya ✅ Shop me ${p.label} me dikhega aur product ke upar View photo ki No.1 wali photo hi dikhegi. Product par click karne se saari View photos dikhengi`) +
              (J.reviewPhotoKeys.length
                ? ` Neeche Review Photos me ${J.reviewPhotoKeys.length} photo dikhengi 📸`
                : ''),
          ),
          reload());
      } catch {
        showToast('Save nahi hua');
      }
    },
    B = productDraft ? getCategory(productDraft.category) : null,
    Gt = !!productDraft && !state.products.some((p) => p.id === productDraft.id),
    Nn = productDraft
      ? [...new Set([productDraft.imageKey, ...productDraft.galleryKeys].filter(Boolean))]
      : [],
    fe = !!B && (B.category === 'Mobiles' || B.category === 'Second Hand'),
    yn = fe ? 'Rail photo' : 'View photo',
    Ul = !B
      ? PHOTO_OPTIONS
      : fe
        ? PHONE_PHOTO_OPTIONS
        : [
            ...PHOTO_OPTIONS.filter(([p]) => p === B.imageKey),
            ...PHOTO_OPTIONS.filter(([p]) => p !== B.imageKey),
          ],
    Wi = () => {
      (S(Nn), v(true));
    },
    nu = (p) =>
      S((V) => {
        if (V.includes(p)) return V.filter((X) => X !== p);
        if (V.length >= 5) return (showToast(`${yn} me 4-5 photo hi chuno — ek hatakar dusri chuno`), V);
        return [...V, p];
      }),
    Ui = () => {
      if (!productDraft) return;
      if (h.length === 0) {
        showToast(
          fe
            ? 'Pehle No.1 photo chuno jo Home wali rail me dikhani hai, fir Done dabao 📱'
            : `Pehle No.1 photo chuno jo product ke upar dikhani hai, fir Done dabao ${B?.emoji ?? '📸'}`,
        );
        return;
      }
      (setProductDraft({
        ...productDraft,
        imageKey: h[0],
        galleryKeys: h.slice(1),
      }),
        v(false),
        showToast(
          fe
            ? `${h.length} rail photo select ho gayi ✓ No.1 wali photo Home wali rail me dikhegi, photo ka background gayab — sirf phone safed background par dikhega. Ab neeche Mobile ka naam, Company aur saari jankari bharo`
            : `${h.length} View photo select ho gayi ✓ No.1 wali photo product ke upar dikhegi, product par click karne se saari photos dikhengi. Ab neeche ${B?.nameLabel ?? 'Product ka Naam'}, Company aur saari jankari bharo, fir Review photos jodo`,
        ));
    },
    Pt = (p) => {
      if (!productDraft) return;
      let V = Nn.filter((X, J) => J !== p);
      (setProductDraft({
        ...productDraft,
        imageKey: V[0] ?? '',
        galleryKeys: V.slice(1),
      }),
        showToast(
          p === 0 && V.length > 0
            ? fe
              ? 'No.1 photo hat gayi — ab agli photo No.1 ban gayi, wahi rail me dikhegi'
              : 'No.1 photo hat gayi — ab agli photo No.1 ban gayi, wahi product ke upar dikhegi'
            : `${yn} hata di`,
        ));
    },
    tu = () => {
      (M(productDraft?.reviewPhotoKeys ?? []), w(true));
    },
    Ri = (p) =>
      M((V) => {
        if (V.includes(p)) return V.filter((X) => X !== p);
        if (V.length >= 12)
          return (showToast('Ek product me zyada se zyada 12 review photos lag sakti hain'), V);
        return [...V, p];
      }),
    ce = () => {
      if (!productDraft) return;
      if ($.length === 0) {
        showToast('Pehle har side ki photo select karo, phir Upload dabao 📸');
        return;
      }
      (setProductDraft({
        ...productDraft,
        reviewPhotoKeys: $,
      }),
        w(false),
        showToast(
          `${$.length} review photo upload ho gayi 📸 Ab Product Save Karo dabao — customer ko neeche Review Photos me dikhengi`,
        ));
    },
    hn = async () => {
      if (!bannerDraft || !bannerDraft.title.trim()) {
        showToast('Banner ka title likho');
        return;
      }
      try {
        (await api.saveBanner({
          ...bannerDraft,
          imageKey: pickBannerDesign(bannerDraft.title, bannerDraft.subtitle, bannerDraft.tag),
        }),
          setBannerDraft(null),
          showToast('Banner save ho gaya ✅ Background design automatic lag gaya ✨'),
          reload());
      } catch {
        showToast('Save nahi hua');
      }
    };
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center justify-between">
          <h3 className="text-[15px] font-extrabold text-[var(--navy)]">
            🖼️ Banners ({state.banners.length})
          </h3>
          <button
            onClick={() => setBannerDraft(emptyBanner())}
            className="flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1.5 text-[11.5px] font-extrabold text-[var(--blue)] active:scale-95"
          >
            <PlusIcon className="h-3.5 w-3.5" />
            {' Naya Banner'}
          </button>
        </div>
        <div className="mt-2 space-y-2">
          {state.banners.map((p) => (
            <div
              key={p.id}
              onClick={() =>
                setBannerDraft({
                  ...p,
                })
              }
              className="flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--line)] p-3 active:bg-blue-50/60"
            >
              <img
                src={bannerPhoto(pickBannerDesign(p.title, p.subtitle, p.tag))}
                alt=""
                aria-hidden
                draggable={false}
                className="h-12 w-[72px] shrink-0 rounded-lg object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] font-extrabold text-[var(--navy)]">{p.title}</div>
                <div className="truncate text-[11px] font-semibold text-[var(--muted)]">
                  {p.tag}
                  {' • '}
                  {p.subtitle}
                </div>
              </div>
              <button
                aria-label={`Edit ${p.title}`}
                onClick={() =>
                  setBannerDraft({
                    ...p,
                  })
                }
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-blue-50 text-[var(--blue)] active:scale-90"
              >
                <PencilIcon className="h-4 w-4" />
              </button>
              <button
                aria-label={`Delete ${p.title}`}
                onClick={async (V) => {
                  V.stopPropagation();
                  try {
                    (await api.deleteBanner({
                      id: p.id,
                    }),
                      showToast('Banner hata diya'),
                      reload());
                  } catch {
                    showToast('Delete nahi hua');
                  }
                }}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-red-50 text-red-600 active:scale-90"
              >
                <Trash2Icon className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
        {bannerDraft && (
          <div ref={scrollIntoViewOnce} className="pop mt-3 space-y-2.5 rounded-2xl bg-blue-50/60 p-3.5">
            <div>
              <label className={labelClass}>Banner Title</label>
              <input
                value={bannerDraft.title}
                onChange={(p) =>
                  setBannerDraft({
                    ...bannerDraft,
                    title: p.target.value,
                  })
                }
                placeholder="Jaise: Latest Mobile - Best Price"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Neeche wali line</label>
              <input
                value={bannerDraft.subtitle}
                onChange={(p) =>
                  setBannerDraft({
                    ...bannerDraft,
                    subtitle: p.target.value,
                  })
                }
                placeholder="EMI Available • Exchange Offer"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Upar wala tag</label>
              <input
                value={bannerDraft.tag}
                onChange={(p) =>
                  setBannerDraft({
                    ...bannerDraft,
                    tag: p.target.value,
                  })
                }
                placeholder="NEW MOBILES"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Banner Background Design (Automatic ✨)</label>
              <BannerPreview banner={bannerDraft} />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => void hn()}
                className="min-h-[50px] flex-1 rounded-xl bg-[var(--blue)] py-3 text-[14px] font-extrabold text-white active:scale-95"
              >
                Banner Save Karo
              </button>
              <button
                onClick={() => setBannerDraft(null)}
                className="rounded-xl bg-white px-4 py-2.5 text-[13px] font-extrabold text-[var(--muted)] ring-1 ring-[var(--line)] active:scale-95"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
      <div>
        <div className="flex items-center justify-between">
          <h3 className="text-[15px] font-extrabold text-[var(--navy)]">
            🛍️ Products ({state.products.length})
          </h3>
          <button
            type="button"
            onClick={() => E(true)}
            className="flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1.5 text-[11.5px] font-extrabold text-[var(--blue)] active:scale-95"
          >
            <PlusIcon className="h-3.5 w-3.5" />
            {' Add Product'}
          </button>
        </div>
        {_ && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]">
            <div className="flex min-h-full items-start justify-center">
              <div className="pop w-full max-w-[430px] rounded-[24px] bg-white p-4 shadow-2xl">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-[21px] font-extrabold leading-tight text-[var(--navy)]">
                      Kya Add Karna Hai?
                    </h3>
                    <p className="mt-1 text-[12.5px] font-semibold leading-relaxed text-[var(--muted)]">
                      Category chuno — jispar click karoge, sirf usi ki jankari bharne ko aayegi.
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Band karo"
                    onClick={() => E(false)}
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-rose-50 text-black active:scale-90"
                  >
                    <XIcon className="h-5 w-5" />
                  </button>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  {PRODUCT_CATEGORIES.map((p) => (
                    <button
                      key={p.key}
                      type="button"
                      onClick={() => startProduct(p)}
                      className={`flex min-h-[92px] flex-col items-center justify-center gap-1 rounded-2xl border px-2 py-3 text-center active:scale-95 ${productDraft && Gt && productDraft.category === p.category ? 'border-2 border-[var(--blue)] bg-blue-50' : 'border-[var(--line)] bg-white'}`}
                    >
                      <span className="text-[30px] leading-none">{p.emoji}</span>
                      <span className="text-[14px] font-extrabold leading-tight text-[var(--navy)]">
                        {p.label}
                      </span>
                      <span className="text-[10.5px] font-semibold leading-tight text-[var(--muted)]">
                        {p.hint}
                      </span>
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => E(false)}
                  className="mt-4 min-h-[52px] w-full rounded-2xl border-2 border-black bg-white px-3 py-3 text-[15px] font-extrabold text-black active:scale-[.98]"
                >
                  Band Karo
                </button>
              </div>
            </div>
          </div>
        )}
        <div className="mt-2 space-y-2">
          {state.products.map((p) => (
            <div
              key={p.id}
              onClick={() =>
                setProductDraft({
                  ...p,
                })
              }
              className="flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--line)] p-3 active:bg-blue-50/60"
            >
              <span className="grid h-16 w-12 shrink-0 place-items-center overflow-hidden rounded-lg bg-white">
                <span className="scale-[.62]">
                  <ProductImage product={p} size="rail" />
                </span>
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] font-extrabold text-[var(--navy)]">{p.name}</div>
                <div className="text-[11px] font-semibold text-[var(--muted)]">
                  {p.category}
                  {' • '}
                  {formatPrice(p.price)}
                </div>
              </div>
              <button
                aria-label={`Edit ${p.name}`}
                onClick={() =>
                  setProductDraft({
                    ...p,
                  })
                }
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-blue-50 text-[var(--blue)] active:scale-90"
              >
                <PencilIcon className="h-4 w-4" />
              </button>
              <button
                aria-label={`Delete ${p.name}`}
                onClick={async (V) => {
                  V.stopPropagation();
                  try {
                    (await api.deleteProduct({
                      id: p.id,
                    }),
                      showToast(`${p.name} hata diya`),
                      reload());
                  } catch {
                    showToast('Delete nahi hua');
                  }
                }}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-red-50 text-red-600 active:scale-90"
              >
                <Trash2Icon className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
        {productDraft && B && (
          <div ref={scrollIntoViewOnce} className="pop mt-3 space-y-2.5 rounded-2xl bg-blue-50/60 p-3.5">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[16px] font-extrabold leading-tight text-[var(--navy)]">
                  {B.emoji} {B.label} {Gt ? 'Add Karo' : 'Edit Karo'}
                </div>
                <p className="mt-0.5 text-[11.5px] font-semibold leading-relaxed text-[var(--muted)]">
                  {'Sirf '}
                  {B.label}
                  {' ki jankari bharo — yehi customer ko dikhegi.'}
                </p>
              </div>
              {Gt && (
                <button
                  type="button"
                  onClick={() => E(true)}
                  className="shrink-0 rounded-full bg-white px-3 py-2 text-[11.5px] font-extrabold text-[var(--blue)] ring-1 ring-blue-100 active:scale-95"
                >
                  Category Badlo
                </button>
              )}
            </div>
            <div>
              <div className={labelClass}>{yn}</div>
              <button
                type="button"
                onClick={Wi}
                className="flex min-h-[60px] w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[var(--blue)] bg-white px-3 py-3.5 text-center active:scale-[.98]"
              >
                <span className="text-[22px] leading-none">{B.emoji}</span>
                <span className="min-w-0">
                  <span className="block text-[15.5px] font-extrabold leading-tight text-[var(--blue)]">
                    {yn}
                  </span>
                  <span className="mt-0.5 block text-[11.5px] font-semibold leading-snug text-[var(--muted)]">
                    {Nn.length > 0
                      ? `${Nn.length} photo select hai — No.1 wali ${fe ? 'Home wali rail' : 'product ke upar'} dikhegi, badalne ke liye click karo`
                      : `Click karke 4-5 photo chuno — pehli (No.1) wali ${fe ? 'Home wali rail' : 'product ke upar'} dikhegi`}
                  </span>
                </span>
              </button>
              {Nn.length > 0 ? (
                <>
                  <div className="mt-2.5 grid grid-cols-3 gap-2">
                    {Nn.map((p, V) => (
                      <div
                        key={`${p}-${V}`}
                        className={`relative overflow-hidden rounded-2xl bg-white ${V === 0 ? 'ring-2 ring-[var(--blue)]' : 'ring-1 ring-[var(--line)]'}`}
                      >
                        <div className="grid h-[104px] place-items-center overflow-hidden bg-white">
                          <span className="scale-[.82]">
                            <ProductImage
                              product={{
                                ...productDraft,
                                imageKey: p,
                              }}
                              size="rail"
                            />
                          </span>
                        </div>
                        <span
                          className={`absolute bottom-1.5 left-1.5 rounded-full px-2 py-0.5 text-[9.5px] font-extrabold text-white ${V === 0 ? 'bg-[var(--blue)]' : 'bg-black/65'}`}
                        >
                          {V === 0 ? (fe ? 'No.1 — Rail me yahi' : 'No.1 — Upar yahi') : `Photo ${V + 1}`}
                        </span>
                        <button
                          type="button"
                          aria-label={`${yn} ${V + 1} hatao`}
                          onClick={() => Pt(V)}
                          className="absolute right-1.5 top-1.5 grid h-8 w-8 place-items-center rounded-full bg-red-600 text-white shadow-lg active:scale-90"
                        >
                          <XIcon className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                  <p className="mt-2 rounded-xl bg-green-50 px-3 py-2.5 text-[12px] font-bold leading-relaxed text-green-700">
                    {fe
                      ? '✓ No.1 wali photo Home wali rail me dikhegi — side scroll karne par bhi aur Shop by Brand me iski company chunne par bhi. Photo ka background gayab rahega, sirf phone safed (white) background par dikhega. Ab neeche Mobile ka naam, Company aur saari jankari bharo, fir Review photos chuno aur Save kar do.'
                      : `✓ No.1 wali photo product ke upar dikhegi. Product par click karne se upar saari View photos dikhengi aur neeche scroll karne par Review Photos alag se dikhengi. Ab neeche ${B.nameLabel}, Company aur saari jankari bharo, fir Review photos chuno aur Save kar do.`}
                  </p>
                </>
              ) : (
                <p className="mt-1.5 text-[11.5px] font-semibold leading-relaxed text-[var(--muted)]">
                  {fe
                    ? 'Pehle yahan Rail photo par click karke 4-5 photo chuno aur Done dabao. Jo photo sabse pehle chunoge (No.1), wahi Home wali rail me dikhegi. Fir neeche naam, company aur saari jankari bharo.'
                    : `Pehle yahan View photo par click karke 4-5 photo chuno aur Done dabao. Jo photo sabse pehle chunoge (No.1), wahi product ke upar dikhegi. Fir neeche ${B.nameLabel}, Company aur saari jankari bharo, fir Review photos jodo.`}
                </p>
              )}
              {d && (
                <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]">
                  <div className="flex min-h-full items-start justify-center">
                    <div className="pop w-full max-w-[430px] rounded-[24px] bg-white p-4 shadow-2xl">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="text-[21px] font-extrabold leading-tight text-[var(--navy)]">
                            {B.emoji} {yn}
                          </h3>
                          <p className="mt-1 text-[12.5px] font-semibold leading-relaxed text-[var(--muted)]">
                            {'Har side ki 4-5 photo chuno, fir neeche Done dabao. '}
                            <span className="font-extrabold text-[var(--blue)]">
                              {fe
                                ? 'Jo photo sabse pehle chunoge (No.1), wahi Home wali rail me dikhegi'
                                : 'Jo photo sabse pehle chunoge (No.1), wahi product ke upar dikhegi'}
                            </span>
                            {fe
                              ? ' — isliye pehle wahi photo chuno jo rail me dikhani hai, fir agli photos chuno. Photo ka background gayab rahega — rail me aur neeche wale card me sirf phone safed (white) background par dikhega, photo ke peeche wala background nahi aayega.'
                              : ' — isliye pehle wahi photo chuno jo product ke upar dikhani hai, fir agli photos chuno. Product par click karne se upar saari View photos dikhengi, aur neeche Review Photos alag se dikhengi.'}
                          </p>
                        </div>
                        <button
                          type="button"
                          aria-label="Band karo"
                          onClick={() => v(false)}
                          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-rose-50 text-black active:scale-90"
                        >
                          <XIcon className="h-5 w-5" />
                        </button>
                      </div>
                      <p className="mt-3 rounded-xl bg-blue-50/70 px-3 py-2.5 text-[12px] font-semibold leading-relaxed text-[var(--muted)]">
                        {
                          '📷 Phone ki gallery se photo upload abhi available nahi hai, isliye gallery nahi khulegi. Abhi in taiyaar '
                        }
                        {fe ? 'phone' : B.label}
                        {
                          ' design me se har side ki photo select karke Done dabao — jab ye feature aayega, tab gallery se asli photo lagegi. No.1 badalna hai to pehle purani No.1 photo hatao, fir jo photo '
                        }
                        {fe ? 'rail' : 'product ke upar'}
                        {' dikhani hai use sabse pehle chuno.'}
                      </p>
                      <div className="mt-4 grid grid-cols-3 gap-2.5">
                       <button type="button" onClick={() => pickPhotos((d) => nu(d))} className="rounded-xl border-2 border-dashed border-blue-400 bg-blue-50 px-3 py-4 text-sm font-bold text-blue-700">📷 Gallery se photo</button>
                        {Ul.map(([p, V]) => {
                          let X = h.indexOf(p),
                            J = X >= 0;
                          return (
                            <button
                              key={p}
                              type="button"
                              aria-pressed={J}
                              aria-label={`${V} ${J ? 'hatao' : 'select karo'}`}
                              onClick={() => nu(p)}
                              className={`relative flex min-h-[132px] flex-col items-center justify-center gap-1 overflow-hidden rounded-2xl border px-1 py-2 text-center active:scale-95 ${J ? 'border-2 border-[var(--blue)] bg-white' : 'border-[var(--line)] bg-white'}`}
                            >
                              {J && (
                                <span className="absolute right-1.5 top-1.5 z-10 grid h-6 min-w-6 place-items-center rounded-full bg-[var(--blue)] px-1 text-[11px] font-extrabold text-white">
                                  {'✓ '}
                                  {X + 1}
                                </span>
                              )}
                              {X === 0 && (
                                <span className="absolute bottom-1.5 left-1/2 z-10 w-max -translate-x-1/2 rounded-full bg-[var(--blue)] px-2 py-0.5 text-[9px] font-extrabold text-white">
                                  {fe ? 'No.1 — Rail wali' : 'No.1 — Upar wali'}
                                </span>
                              )}
                              <span className="grid h-[88px] w-full place-items-center overflow-hidden">
                                <span className="scale-[.8]">
                                  <ProductImage
                                    product={{
                                      ...productDraft,
                                      imageKey: p,
                                    }}
                                    size="rail"
                                  />
                                </span>
                              </span>
                              <span className="text-[10.5px] font-extrabold leading-tight text-[var(--navy)]">
                                {V}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                      <p className="mt-3 text-center text-[12.5px] font-extrabold text-[var(--muted)]">
                        {h.length > 0
                          ? `${h.length} photo select hui hai — No.1 wali ${fe ? 'rail' : 'product ke upar'} dikhegi`
                          : 'Abhi koi photo select nahi hui — pehle No.1 wali chuno'}
                      </p>
                      <button
                        type="button"
                        onClick={Ui}
                        className="mt-2 min-h-[58px] w-full rounded-2xl bg-[var(--blue)] px-3 py-3.5 text-[16px] font-extrabold text-white shadow-lg shadow-blue-600/30 active:scale-[.98]"
                      >
                        ✓ Done{h.length > 0 ? ` (${h.length} photo)` : ''}
                      </button>
                      <button
                        type="button"
                        onClick={() => v(false)}
                        className="mt-2.5 min-h-[52px] w-full rounded-2xl border-2 border-black bg-white px-3 py-3 text-[15px] font-extrabold text-black active:scale-[.98]"
                      >
                        Band Karo
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div>
              <label className={labelClass}>{B.nameLabel}</label>
              <input
                value={productDraft.name}
                onChange={(p) =>
                  setProductDraft({
                    ...productDraft,
                    name: p.target.value,
                  })
                }
                placeholder={B.namePlaceholder}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Company</label>
              <input
                value={productDraft.brand}
                list="company-options"
                onChange={(p) =>
                  setProductDraft({
                    ...productDraft,
                    brand: p.target.value,
                  })
                }
                placeholder={B.companyPlaceholder}
                className={inputClass}
              />
              <datalist id="company-options">
                {B.companies.map((p) => (
                  <option key={p} value={p} />
                ))}
              </datalist>
            </div>
            <div>
              <label className={labelClass}>Detail line (Optional)</label>
              <input
                value={productDraft.sub}
                onChange={(p) =>
                  setProductDraft({
                    ...productDraft,
                    sub: p.target.value,
                  })
                }
                placeholder="Khaali chhoda to upar wali jankari se apne aap ban jayegi"
                className={inputClass}
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="col-span-2">
                <label className={labelClass}>Rate (₹)</label>
                <input
                  type="number"
                  inputMode="numeric"
                  value={productDraft.price}
                  onChange={(p) =>
                    setProductDraft({
                      ...productDraft,
                      price: Number(p.target.value) || 0,
                    })
                  }
                  className={inputClass}
                />
              </div>
              {B.fields.map((p) => (
                <div key={p.key}>
                  <label className={labelClass}>
                    {p.label}
                    {p.optional ? ' (Optional)' : ''}
                  </label>
                  <input
                    value={getSpecValue(productDraft, p)}
                    onChange={(V) => setProductDraft(setSpecValue(productDraft, p, V.target.value))}
                    placeholder={p.placeholder}
                    className={inputClass}
                  />
                </div>
              ))}
              <div>
                <label className={labelClass}>Badge</label>
                <select
                  value={productDraft.badge}
                  onChange={(p) =>
                    setProductDraft({
                      ...productDraft,
                      badge: p.target.value,
                    })
                  }
                  className={inputClass}
                >
                  <option value="">Koi nahi</option>
                  <option>HOT</option>
                  <option>NEW</option>
                </select>
              </div>
            </div>
            <div>
              <label className={labelClass}>Review photos</label>
              <button
                type="button"
                onClick={tu}
                className="flex min-h-[60px] w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[var(--blue)] bg-white px-3 py-3.5 text-center active:scale-[.98]"
              >
                <span className="text-[22px] leading-none">📸</span>
                <span className="min-w-0">
                  <span className="block text-[15.5px] font-extrabold leading-tight text-[var(--blue)]">
                    Review photos
                  </span>
                  <span className="mt-0.5 block text-[11.5px] font-semibold leading-snug text-[var(--muted)]">
                    {productDraft.reviewPhotoKeys.length > 0
                      ? `${productDraft.reviewPhotoKeys.length} photo lagi hai — badalne ke liye click karo`
                      : 'Click karke is product ki har side ki photo select karo'}
                  </span>
                </span>
              </button>
              {productDraft.reviewPhotoKeys.length > 0 ? (
                <>
                  <div className="mt-2.5 grid grid-cols-3 gap-2">
                    {productDraft.reviewPhotoKeys.map((p, V) => (
                      <div
                        key={`${p}-${V}`}
                        className="relative overflow-hidden rounded-2xl bg-white ring-1 ring-[var(--line)]"
                      >
                        <div className="grid h-[104px] place-items-center overflow-hidden bg-white">
                          <span className="scale-[.82]">
                            <ProductImage
                              product={{
                                ...productDraft,
                                imageKey: p,
                              }}
                              size="rail"
                            />
                          </span>
                        </div>
                        <span className="absolute bottom-1.5 left-1.5 rounded-full bg-black/65 px-2 py-0.5 text-[9.5px] font-extrabold text-white">
                          {'Photo '}
                          {V + 1}
                        </span>
                        <button
                          type="button"
                          aria-label={`Review photo ${V + 1} hatao`}
                          onClick={() =>
                            setProductDraft({
                              ...productDraft,
                              reviewPhotoKeys: productDraft.reviewPhotoKeys.filter((X, J) => J !== V),
                            })
                          }
                          className="absolute right-1.5 top-1.5 grid h-8 w-8 place-items-center rounded-full bg-red-600 text-white shadow-lg active:scale-90"
                        >
                          <XIcon className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                  <p className="mt-2 rounded-xl bg-green-50 px-3 py-2.5 text-[12px] font-bold leading-relaxed text-green-700">
                    {'✓ '}
                    {productDraft.reviewPhotoKeys.length}
                    {
                      ' review photo upload ho gayi. Product Save karte hi customer jab ye product kholega, to neeche Review Photos me yahi photos dikhengi.'
                    }
                  </p>
                </>
              ) : (
                <p className="mt-1.5 text-[11.5px] font-semibold leading-relaxed text-[var(--muted)]">
                  Abhi koi review photo nahi jodi. Upar Review photos par click karke har side ki photo select
                  karo aur Upload dabao — wahi photos customer ko is product ke page par neeche Review Photos
                  me dikhengi.
                </p>
              )}
              {k && (
                <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]">
                  <div className="flex min-h-full items-start justify-center">
                    <div className="pop w-full max-w-[430px] rounded-[24px] bg-white p-4 shadow-2xl">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="text-[21px] font-extrabold leading-tight text-[var(--navy)]">
                            📸 Review photos
                          </h3>
                          <p className="mt-1 text-[12.5px] font-semibold leading-relaxed text-[var(--muted)]">
                            {'Is '}
                            {B.label}
                            {
                              ' ki har side ki photo select karo, phir neeche Upload dabao. Yehi photos customer ko product ke page par neeche Review Photos me dikhengi.'
                            }
                          </p>
                        </div>
                        <button
                          type="button"
                          aria-label="Band karo"
                          onClick={() => w(false)}
                          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-rose-50 text-black active:scale-90"
                        >
                          <XIcon className="h-5 w-5" />
                        </button>
                      </div>
                      <p className="mt-3 rounded-xl bg-blue-50/70 px-3 py-2.5 text-[12px] font-semibold leading-relaxed text-[var(--muted)]">
                        {
                          '📷 Phone ki gallery se photo upload abhi available nahi hai, isliye gallery nahi khulegi. Abhi in taiyaar photo/design me se har side ki photo select karke Upload dabao — jab ye feature aayega, tab gallery se asli photo lagegi. '
                        }
                        {fe ? 'Home wali rail' : 'Product ke upar'}
                        {' wali No.1 photo upar wale '}
                        {yn}
                        {' se hi rahegi, yahan se nahi badlegi.'}
                      <div className="mt-3 grid grid-cols-2 gap-2"><button type="button" onClick={()=>pickPhotos(d=>Ri(d))} className="rounded-xl bg-blue-600 px-3 py-3 text-sm font-bold text-white">🖼️ Gallery se photo</button><button type="button" onClick={()=>pickPhotos(d=>Ri(d),1)} className="rounded-xl bg-green-600 px-3 py-3 text-sm font-bold text-white">📷 Camera se photo</button></div>
                      </p>
                      <div className="mt-4 grid grid-cols-3 gap-2.5">
                        {PHOTO_OPTIONS.map(([p, V]) => {
                          let X = $.indexOf(p),
                            J = X >= 0;
                          return (
                            <button
                              key={p}
                              type="button"
                              aria-pressed={J}
                              aria-label={`${V} ${J ? 'hatao' : 'select karo'}`}
                              onClick={() => Ri(p)}
                              className={`relative flex min-h-[132px] flex-col items-center justify-center gap-1 overflow-hidden rounded-2xl border px-1 py-2 text-center active:scale-95 ${J ? 'border-2 border-[var(--blue)] bg-white' : 'border-[var(--line)] bg-white'}`}
                            >
                              {J && (
                                <span className="absolute right-1.5 top-1.5 z-10 grid h-6 min-w-6 place-items-center rounded-full bg-[var(--blue)] px-1 text-[11px] font-extrabold text-white">
                                  {'✓ '}
                                  {X + 1}
                                </span>
                              )}
                              <span className="grid h-[88px] w-full place-items-center overflow-hidden">
                                <span className="scale-[.8]">
                                  <ProductImage
                                    product={{
                                      ...productDraft,
                                      imageKey: p,
                                    }}
                                    size="rail"
                                  />
                                </span>
                              </span>
                              <span className="text-[10.5px] font-extrabold leading-tight text-[var(--navy)]">
                                {V}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                      <p className="mt-3 text-center text-[12.5px] font-extrabold text-[var(--muted)]">
                        {$.length > 0 ? `${$.length} photo select hui hai` : 'Abhi koi photo select nahi hui'}
                      </p>
                      <button
                        type="button"
                        onClick={ce}
                        className="mt-2 min-h-[58px] w-full rounded-2xl bg-[var(--blue)] px-3 py-3.5 text-[16px] font-extrabold text-white shadow-lg shadow-blue-600/30 active:scale-[.98]"
                      >
                        ⬆️ Upload Karo{$.length > 0 ? ` (${$.length} photo)` : ''}
                      </button>
                      <button
                        type="button"
                        onClick={() => w(false)}
                        className="mt-2.5 min-h-[52px] w-full rounded-2xl border-2 border-black bg-white px-3 py-3 text-[15px] font-extrabold text-black active:scale-[.98]"
                      >
                        Band Karo
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div>
              <label className={labelClass}>
                Description (Optional — likhna hai to likho, nahi to chhod do)
              </label>
              <textarea
                value={productDraft.details}
                onChange={(p) =>
                  setProductDraft({
                    ...productDraft,
                    details: p.target.value,
                  })
                }
                rows={3}
                placeholder={`Jaise: Ye ${B.label} kaisa hai, customer ko kya khaas milega — apne shabdon me likho. Khaali chhoda to bhi Save ho jayega.`}
                className={inputClass}
              />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => void saveProduct()}
                className="min-h-[50px] flex-1 rounded-xl bg-[var(--blue)] py-3 text-[14px] font-extrabold text-white active:scale-95"
              >
                Product Save Karo
              </button>
              <button
                onClick={() => setProductDraft(null)}
                className="rounded-xl bg-white px-4 py-2.5 text-[13px] font-extrabold text-[var(--muted)] ring-1 ring-[var(--line)] active:scale-95"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
      <div>
        <h3 className="text-[15px] font-extrabold text-[var(--navy)]">🏪 Dukaan / Profile Edit</h3>
        <div className="mt-2 space-y-2.5">
          <div>
            <label className={labelClass}>
              Shop ka Naam (header, logo, chatbot, Profile — har jagah yahi dikhega)
            </label>
            <input
              value={settings.shopName}
              onChange={(p) => {
                (setSettings({
                  ...settings,
                  shopName: p.target.value,
                }),
                  O(''));
              }}
              className={inputClass}
            />
            <button
              type="button"
              onClick={() => void saveShopSettings('name')}
              className="mt-2.5 min-h-[56px] w-full rounded-2xl bg-[var(--blue)] py-3.5 text-[16px] font-extrabold text-white shadow-lg shadow-blue-600/30 active:scale-[.98]"
            >
              💾 Naam Save Karo
            </button>
            {Z && (
              <p className="pop mt-2 rounded-xl bg-green-50 px-3 py-2.5 text-center text-[12.5px] font-extrabold text-green-700">
                {Z}
              </p>
            )}
          </div>
          <div className="rounded-2xl border border-[var(--line)] bg-blue-50/50 p-3.5">
            <label className={labelClass}>Logo</label>
            <div className="flex items-center justify-center gap-2">
              <ShopLogo
                logoKey={settings.logoKey}
                shopName={settings.shopName || 'Mobile Shop'}
                size={settings.logoSize ?? 46}
                offsetX={settings.logoOffsetX ?? 0}
                offsetY={settings.logoOffsetY ?? 0}
              />
              <span className="min-w-0 text-[13px] font-extrabold uppercase leading-tight text-black [overflow-wrap:anywhere]">
                {settings.shopName || 'Mobile Shop'}
              </span>
            </div>
            <p className="mt-3 rounded-xl bg-white px-3 py-2.5 text-[12px] font-semibold leading-relaxed text-[var(--muted)]">
              Jo logo chunoge, wahi yahan dikhega aur upar header ke gol circle me bhi wahi dikhega.
            </p>
            <button
              type="button"
              onClick={() => {
                (Y(''), Ce(true));
              }}
              className="mt-3 min-h-[56px] w-full rounded-2xl bg-[var(--blue)] py-3.5 text-[16px] font-extrabold text-white shadow-lg shadow-blue-600/30 active:scale-[.98]"
            >
              ⬆️ Upload shop logo
            </button>
            {N && !s && (
              <p className="pop mt-2 rounded-xl bg-green-50 px-3 py-2.5 text-center text-[12.5px] font-extrabold text-green-700">
                {N}
              </p>
            )}
            {s && (
              <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]">
                <div className="flex min-h-full items-start justify-center">
                  <div className="pop w-full max-w-[430px] rounded-[24px] bg-white p-4 shadow-2xl">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="text-[21px] font-extrabold leading-tight text-[var(--navy)]">
                          ⬆️ Upload shop logo
                        </h3>
                        <p className="mt-1 text-[12.5px] font-semibold leading-relaxed text-[var(--muted)]">
                          Jis logo par click karoge, wahi logo lag jayega — yahan bhi dikhega aur upar header
                          me bhi wahi dikhega.
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label="Band karo"
                        onClick={() => {
                          (setSettings({
                            ...settings,
                            logoKey: state.settings.logoKey,
                            logoSize: state.settings.logoSize,
                            logoOffsetX: state.settings.logoOffsetX,
                            logoOffsetY: state.settings.logoOffsetY,
                          }),
                            Ce(false));
                        }}
                        className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-rose-50 text-black active:scale-90"
                      >
                        <XIcon className="h-5 w-5" />
                      </button>
                    </div>
                    <div className="mt-4 rounded-[20px] border border-[var(--line)] bg-white px-3.5 py-3">
                      <div key={settings.logoKey} className="pop flex items-center gap-2">
                        <ShopLogo
                          logoKey={settings.logoKey}
                          shopName={settings.shopName || 'Mobile Shop'}
                          size={settings.logoSize ?? 46}
                          offsetX={settings.logoOffsetX ?? 0}
                          offsetY={settings.logoOffsetY ?? 0}
                        />
                        <span className="min-w-0">
                          <span className="block text-[12.5px] font-extrabold uppercase leading-tight text-black [overflow-wrap:anywhere]">
                            {settings.shopName || 'Mobile Shop'}
                          </span>
                          <span className="mt-0.5 block text-[11.5px] font-semibold text-[var(--muted)]">
                            {Tn ? 'Logo laga rahe hain…' : 'Header me bilkul aisa hi dikhega'}
                          </span>
                        </span>
                      </div>
                    </div>
                    <p className="mt-3 rounded-xl bg-blue-50/70 px-3 py-2.5 text-[12px] font-semibold leading-relaxed text-[var(--muted)]">
                      📷 Photo uploads are not available yet — gallery se apna logo abhi nahi chun sakte,
                      isliye gallery nahi khulegi. Abhi in taiyaar logo me se chun lo — jab ye feature aayega,
                      tab gallery se apna logo lagega.
                    </p>
                    <div className="mt-4 grid grid-cols-3 gap-2.5">
                      {Object.entries(LOGO_STYLES).map(([p, V]) => {
                        let X = (settings.logoKey || 'purple') === p;
                        return (
                          <button
                            key={p}
                            type="button"
                            disabled={Tn}
                            onClick={() => void saveLogo(p)}
                            className={`flex min-h-[104px] flex-col items-center justify-center gap-1.5 rounded-2xl border px-1 py-3 text-center active:scale-95 disabled:opacity-60 ${X ? 'border-2 border-[var(--blue)] bg-blue-50' : 'border-[var(--line)] bg-white'}`}
                          >
                            <ShopLogo logoKey={p} shopName={settings.shopName || 'Mobile Shop'} size={58} />
                            <span className="text-[11.5px] font-extrabold leading-tight text-[var(--navy)]">
                              {X ? '✓ ' : ''}
                              {V.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {N && (
                      <p className="pop mt-3 rounded-xl bg-green-50 px-3 py-2.5 text-center text-[12.5px] font-extrabold text-green-700">
                        {N}
                      </p>
                    )}
                    <p className="mt-4 text-[13px] font-extrabold text-[var(--navy)]">
                      Logo ka size / position adjust karna hai to neeche se karo, fir Save Logo dabao
                    </p>
                    <div className="mt-3 flex flex-col items-center">
                      <div
                        role="img"
                        aria-label="Logo preview — ungli se ghaseet kar position adjust karo"
                        className="cursor-grab touch-none select-none active:cursor-grabbing"
                        onPointerDown={(p) => {
                          ((Kn.current = {
                            x: p.clientX,
                            y: p.clientY,
                            ox: settings.logoOffsetX ?? 0,
                            oy: settings.logoOffsetY ?? 0,
                          }),
                            p.target.setPointerCapture?.(p.pointerId));
                        }}
                        onPointerMove={(p) => {
                          let V = Kn.current;
                          if (!V) return;
                          let X = (J) => Math.max(-12, Math.min(12, Math.round(J)));
                          setSettings({
                            ...settings,
                            logoOffsetX: X(V.ox + ((p.clientX - V.x) / 132) * 100),
                            logoOffsetY: X(V.oy + ((p.clientY - V.y) / 132) * 100),
                          });
                        }}
                        onPointerUp={() => {
                          Kn.current = null;
                        }}
                        onPointerCancel={() => {
                          Kn.current = null;
                        }}
                      >
                        <ShopLogo
                          logoKey={settings.logoKey}
                          shopName={settings.shopName || 'Mobile Shop'}
                          size={132}
                          offsetX={settings.logoOffsetX ?? 0}
                          offsetY={settings.logoOffsetY ?? 0}
                        />
                      </div>
                      <p className="mt-2 text-center text-[11.5px] font-semibold leading-relaxed text-[var(--muted)]">
                        Gol circle ko ungli se ghaseet (drag) karke andar ka naam idhar-udhar adjust karo.
                        Naam ab circle se bahar nahi katega.
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          setSettings({
                            ...settings,
                            logoOffsetX: 0,
                            logoOffsetY: 0,
                          })
                        }
                        className="mt-2 min-h-[44px] rounded-full bg-white px-4 py-2 text-[12.5px] font-extrabold text-[var(--blue)] ring-1 ring-blue-100 active:scale-95"
                      >
                        Logo ko beech me lao
                      </button>
                      <div className="mt-2 flex items-center gap-2">
                        <span className="text-[11px] font-extrabold text-[var(--muted)]">
                          Header me aisa lagega:
                        </span>
                        <ShopLogo
                          logoKey={settings.logoKey}
                          shopName={settings.shopName || 'Mobile Shop'}
                          size={settings.logoSize ?? 46}
                          offsetX={settings.logoOffsetX ?? 0}
                          offsetY={settings.logoOffsetY ?? 0}
                        />
                        <span className="text-[11px] font-extrabold text-[var(--navy)]">
                          {settings.logoSize ?? 46}px
                        </span>
                      </div>
                    </div>
                    <label className={`${labelClass} mt-4`}>
                      Logo Size — chhota / bada ({settings.logoSize ?? 46})
                    </label>
                    <input
                      type="range"
                      min={36}
                      max={64}
                      step={1}
                      value={settings.logoSize ?? 46}
                      aria-label="Logo size"
                      onChange={(p) =>
                        setSettings({
                          ...settings,
                          logoSize: Number(p.target.value),
                        })
                      }
                      className="w-full accent-[var(--blue)]"
                    />
                    <div className="flex justify-between text-[10.5px] font-extrabold text-[var(--muted)]">
                      <span>Chhota</span>
                      <span>Bada</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => void saveShopSettings('logo')}
                      className="mt-2.5 min-h-[56px] w-full rounded-2xl bg-[var(--blue)] py-3.5 text-[16px] font-extrabold text-white shadow-lg shadow-blue-600/30 active:scale-[.98]"
                    >
                      💾 Save Logo
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        (setSettings({
                          ...settings,
                          logoKey: state.settings.logoKey,
                          logoSize: state.settings.logoSize,
                          logoOffsetX: state.settings.logoOffsetX,
                          logoOffsetY: state.settings.logoOffsetY,
                        }),
                          Ce(false));
                      }}
                      className="mt-2 min-h-[50px] w-full rounded-2xl bg-white py-3 text-[14px] font-extrabold text-[var(--muted)] ring-1 ring-[var(--line)] active:scale-[.98]"
                    >
                      Band Karo
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div>
            <label className={labelClass}>Owner ka Naam</label>
            <input
              value={settings.ownerName}
              onChange={(p) =>
                setSettings({
                  ...settings,
                  ownerName: p.target.value,
                })
              }
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Dukaan ke baare me</label>
            <textarea
              value={settings.about}
              rows={3}
              onChange={(p) =>
                setSettings({
                  ...settings,
                  about: p.target.value,
                })
              }
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Location</label>
            <input
              value={settings.location}
              onChange={(p) =>
                setSettings({
                  ...settings,
                  location: p.target.value,
                })
              }
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>📱 Apna Mobile Number (poori website me yahi chalega)</label>
            <input
              value={settings.phone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '')}
              inputMode="numeric"
              maxLength={10}
              onChange={(p) =>
                setSettings({
                  ...settings,
                  phone: p.target.value.replace(/\D/g, ''),
                })
              }
              placeholder="10-digit mobile number"
              className={inputClass}
            />
            <p className="mt-1 text-[11px] font-semibold text-[var(--muted)]">
              Number badalte hi WhatsApp, Call, Recharge aur Repair — sab jagah naya number chalega. Number
              website par likha nahi dikhega.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--line)] bg-blue-50/50 p-3.5">
            <label className={labelClass}>Owner Photo</label>
            <div className="flex items-center gap-3">
              <OwnerPhoto photoKey={settings.ownerPhotoKey} ownerName={settings.ownerName} size={64} />
              <p className="min-w-0 flex-1 text-[12px] font-semibold leading-relaxed text-[var(--muted)]">
                Yehi photo Profile me tumhare naam ke upar wale bade gol circle me dikhti hai. Badalne ke liye
                neeche wala button dabao.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                (vn(''), dn(true));
              }}
              className="mt-3 min-h-[56px] w-full rounded-2xl bg-[var(--blue)] py-3.5 text-[16px] font-extrabold text-white shadow-lg shadow-blue-600/30 active:scale-[.98]"
            >
              📷 Owner Photo Change
            </button>
            {je && !An && (
              <p className="pop mt-2 rounded-xl bg-green-50 px-3 py-2.5 text-center text-[12.5px] font-extrabold text-green-700">
                {je}
              </p>
            )}
          </div>
          {An && (
            <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]">
              <div className="flex min-h-full items-start justify-center">
                <div className="pop w-full max-w-[430px] rounded-[24px] bg-white p-4 shadow-2xl">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-[21px] font-extrabold leading-tight text-[var(--navy)]">
                        Owner Photo Change
                      </h3>
                      <p className="mt-1 text-[12.5px] font-semibold leading-relaxed text-[var(--muted)]">
                        Jis photo par click karoge, wahi photo Profile me naam ke upar wale gol circle me lag
                        jayegi.
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label="Band karo"
                      onClick={() => dn(false)}
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-rose-50 text-black active:scale-90"
                    >
                      <XIcon className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="mt-4 rounded-[22px] bg-[#14181f] px-4 py-5 text-center text-white">
                    <div key={settings.ownerPhotoKey} className="pop mx-auto w-max">
                      <OwnerPhoto
                        photoKey={settings.ownerPhotoKey}
                        ownerName={settings.ownerName}
                        size={112}
                      />
                    </div>
                    <div className="mt-3 text-[24px] font-extrabold leading-tight [overflow-wrap:anywhere]">
                      {settings.ownerName || 'Owner'}
                    </div>
                    <div className="text-[14px] font-extrabold text-orange-500 [overflow-wrap:anywhere]">
                      {settings.shopName}
                    </div>
                    <p className="mt-2 text-[11.5px] font-semibold text-slate-300">
                      {Me ? 'Photo laga rahe hain…' : 'Profile me bilkul aisa hi dikhega'}
                    </p>
                  </div>
                  <p className="mt-3 rounded-xl bg-blue-50/70 px-3 py-2.5 text-[12px] font-semibold leading-relaxed text-[var(--muted)]">
                    📷 Gallery se apni asli photo upload abhi available nahi hai, isliye gallery nahi khulegi.
                    Abhi in photo/design me se chun lo — jab ye feature aayega, tab gallery se apni photo
                    lagegi.
                  </p>
                  <div className="mt-4 grid grid-cols-3 gap-2.5">
                    {Object.entries(OWNER_PHOTOS).map(([p, V]) => {
                      let X = (settings.ownerPhotoKey || 'businessman') === p;
                      return (
                        <button
                          key={p}
                          type="button"
                          disabled={Me}
                          onClick={() => void saveOwnerPhoto(p)}
                          className={`flex min-h-[104px] flex-col items-center justify-center gap-1.5 rounded-2xl border px-1 py-3 text-center active:scale-95 disabled:opacity-60 ${X ? 'border-2 border-[var(--blue)] bg-blue-50' : 'border-[var(--line)] bg-white'}`}
                        >
                          <OwnerPhoto photoKey={p} ownerName={settings.ownerName} size={56} />
                          <span className="text-[11.5px] font-extrabold leading-tight text-[var(--navy)]">
                            {X ? '✓ ' : ''}
                            {V.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {je && (
                    <p className="pop mt-3 rounded-xl bg-green-50 px-3 py-2.5 text-center text-[12.5px] font-extrabold text-green-700">
                      {je}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => dn(false)}
                    className="mt-4 min-h-[54px] w-full rounded-2xl bg-[var(--blue)] px-3 py-3.5 text-[15px] font-extrabold text-white active:scale-[.98]"
                  >
                    Ho Gaya — Band Karo
                  </button>
                </div>
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={() => void saveShopSettings()}
            className="min-h-[52px] w-full rounded-xl bg-[var(--blue)] py-3 text-[14.5px] font-extrabold text-white active:scale-[.98]"
          >
            Naam / Logo / Number Save Karo
          </button>
          <div className="rounded-2xl border border-[var(--line)] bg-blue-50/50 p-3.5">
            <div className="text-[15px] font-extrabold text-[var(--navy)]">🔗 Instagram / YouTube Link</div>
            <p className="mt-1 text-[11.5px] font-semibold leading-relaxed text-[var(--muted)]">
              Yahan apna link dalo — fir upar Profile me Instagram par click karne se tumhari Instagram
              profile khulegi, YouTube par click karne se tumhara YouTube channel khulega aur WhatsApp par
              click karne se tumhare number par WhatsApp chat khulegi.
            </p>
            <div className="mt-3">
              <label className={labelClass}>📸 Instagram Link</label>
              <input
                value={settings.instagramUrl ?? ''}
                inputMode="url"
                autoCapitalize="none"
                autoCorrect="off"
                onChange={(p) => {
                  (setSettings({
                    ...settings,
                    instagramUrl: p.target.value,
                  }),
                    mn(''));
                }}
                placeholder="Jaise: https://instagram.com/tumhara_username ya sirf @username"
                className={inputClass}
              />
            </div>
            <div className="mt-3">
              <label className={labelClass}>▶️ YouTube Link</label>
              <input
                value={settings.youtubeUrl ?? ''}
                inputMode="url"
                autoCapitalize="none"
                autoCorrect="off"
                onChange={(p) => {
                  (setSettings({
                    ...settings,
                    youtubeUrl: p.target.value,
                  }),
                    mn(''));
                }}
                placeholder="Jaise: https://youtube.com/@tumhara_channel ya sirf @channel"
                className={inputClass}
              />
            </div>
            <button
              type="button"
              onClick={() => void saveShopSettings('social')}
              className="mt-3 min-h-[56px] w-full rounded-2xl bg-[var(--blue)] py-3.5 text-[16px] font-extrabold text-white shadow-lg shadow-blue-600/30 active:scale-[.98]"
            >
              💾 Instagram / YouTube Link Save Karo
            </button>
            {Jn && (
              <p className="pop mt-2 rounded-xl bg-green-50 px-3 py-2.5 text-center text-[12.5px] font-extrabold leading-relaxed text-green-700">
                {Jn}
              </p>
            )}
            {(settings.instagramUrl?.trim() || settings.youtubeUrl?.trim()) && (
              <div className="mt-3 flex flex-wrap gap-2">
                {settings.instagramUrl?.trim() && (
                  <a
                    href={socialLink(settings.instagramUrl, 'instagram')}
                    target="_blank"
                    rel="noopener"
                    className="rounded-full bg-white px-3.5 py-2 text-[12px] font-extrabold text-[var(--blue)] ring-1 ring-blue-100 active:scale-95"
                  >
                    📸 Instagram khol kar dekho →
                  </a>
                )}
                {settings.youtubeUrl?.trim() && (
                  <a
                    href={socialLink(settings.youtubeUrl, 'youtube')}
                    target="_blank"
                    rel="noopener"
                    className="rounded-full bg-white px-3.5 py-2 text-[12px] font-extrabold text-red-600 ring-1 ring-red-100 active:scale-95"
                  >
                    ▶️ YouTube khol kar dekho →
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      <div>
        <div className="flex items-center justify-between">
          <h3 className="text-[15px] font-extrabold text-[var(--navy)]">
            🔧 Repair Offers ({state.repairOffers.length})
          </h3>
          <button
            onClick={() =>
              setOfferDraft({
                id: 0,
                title: '',
                detail: '',
                price: '',
              })
            }
            className="flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1.5 text-[11.5px] font-extrabold text-[var(--blue)] active:scale-95"
          >
            <PlusIcon className="h-3.5 w-3.5" />
            {' Naya Offer'}
          </button>
        </div>
        {state.repairOffers.length === 0 && (
          <p className="mt-2 text-[12.5px] font-semibold text-[var(--muted)]">
            Abhi koi repair offer nahi hai — Naya Offer dabakar lagao.
          </p>
        )}
        <div className="mt-2 space-y-2">
          {state.repairOffers.map((p) => (
            <div
              key={p.id}
              onClick={() =>
                setOfferDraft({
                  ...p,
                })
              }
              className="flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--line)] p-3 active:bg-blue-50/60"
            >
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] font-extrabold text-[var(--navy)]">
                  {p.title}
                  {p.price ? ` • ${p.price}` : ''}
                </div>
                <div className="truncate text-[11px] font-semibold text-[var(--muted)]">{p.detail}</div>
              </div>
              <button
                aria-label={`Edit ${p.title}`}
                onClick={() =>
                  setOfferDraft({
                    ...p,
                  })
                }
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-blue-50 text-[var(--blue)] active:scale-90"
              >
                <PencilIcon className="h-4 w-4" />
              </button>
              <button
                aria-label={`Delete ${p.title}`}
                onClick={async (V) => {
                  V.stopPropagation();
                  try {
                    (await api.deleteRepairOffer({
                      id: p.id,
                    }),
                      showToast('Offer hata diya'),
                      reload());
                  } catch {
                    showToast('Delete nahi hua');
                  }
                }}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-red-50 text-red-600 active:scale-90"
              >
                <Trash2Icon className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
        {offerDraft && (
          <div ref={scrollIntoViewOnce} className="pop mt-3 space-y-2.5 rounded-2xl bg-blue-50/60 p-3.5">
            <div>
              <label className={labelClass}>Offer ka Naam</label>
              <input
                value={offerDraft.title}
                onChange={(p) =>
                  setOfferDraft({
                    ...offerDraft,
                    title: p.target.value,
                  })
                }
                placeholder="Jaise: Screen Change Offer"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Detail</label>
              <input
                value={offerDraft.detail}
                onChange={(p) =>
                  setOfferDraft({
                    ...offerDraft,
                    detail: p.target.value,
                  })
                }
                placeholder="Jaise: Original display, 30 min me kaam"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Rate / Offer line</label>
              <input
                value={offerDraft.price}
                onChange={(p) =>
                  setOfferDraft({
                    ...offerDraft,
                    price: p.target.value,
                  })
                }
                placeholder="Jaise: ₹999 se shuru / 20% OFF / FREE"
                className={inputClass}
              />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => void saveOffer()}
                className="min-h-[50px] flex-1 rounded-xl bg-[var(--blue)] py-3 text-[14px] font-extrabold text-white active:scale-95"
              >
                Offer Save Karo
              </button>
              <button
                onClick={() => setOfferDraft(null)}
                className="rounded-xl bg-white px-4 py-2.5 text-[13px] font-extrabold text-[var(--muted)] ring-1 ring-[var(--line)] active:scale-95"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
      <div className="border-t-2 border-dashed border-violet-200 pt-5">
        <h3 className="flex items-center gap-2 text-[15px] font-extrabold text-[var(--navy)]">
          <LockIcon className="h-4 w-4 text-violet-600" />
          {' Chatbot Edit'}
        </h3>
        <div className="mt-2">
          <ChatQaEditor state={state} showToast={showToast} reload={reload} />
        </div>
      </div>
    </div>
  );
}
