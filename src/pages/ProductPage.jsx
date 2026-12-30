import { ProductImage } from '../components/ProductImage.jsx';
import { api } from '../lib/api.js';
import { PHOTO_OPTIONS } from '../lib/catalog.js';
import { formatPrice, whatsappLink } from '../lib/format.js';
import { inputClass, labelClass } from '../lib/styles.js';
import {
  ArrowLeftIcon,
  BadgeCheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  HeartIcon,
  LockIcon,
  MessageCircleIcon,
  PhoneIcon,
  PlayIcon,
  RefreshCcwIcon,
  ShieldCheckIcon,
  ShoppingCartIcon,
  Trash2Icon,
  TruckIcon,
  XIcon,
} from 'lucide-react';
import { useState } from 'react';

export function ProductPage({
  product,
  shopPhone,
  shopName,
  ownerLoggedIn,
  onBack,
  addToCart,
  wished,
  toggleWish,
  showToast,
  reload,
}) {
  let gallery = [product.imageKey, ...product.galleryKeys.filter((N) => N !== product.imageKey)],
    [photoIndex, setPhotoIndex] = useState(0),
    [videoUrl, setVideoUrl] = useState(product.videoUrl),
    [reviewVideo, setReviewVideo] = useState(''),
    [openReviewPhoto, setOpenReviewPhoto] = useState(null),
    [details, setDetails] = useState(product.details),
    [saving, setSaving] = useState(false),
    currentPhoto = gallery[Math.min(photoIndex, gallery.length - 1)] ?? product.imageKey,
    save = async (N, Y) => {
      setSaving(true);
      try {
        (await api.saveProduct({
          ...product,
          mrp: product.price,
          ...N,
        }),
          showToast(Y),
          await reload());
      } catch {
        showToast('Save nahi hua — phir try karo');
      }
      setSaving(false);
    },
    specRows = [
      ['Company', product.brand],
      ['Category', product.category],
      ...(product.specs?.length
        ? product.specs.map((N) => [N.label, N.value])
        : [
            ['RAM', product.ram],
            ['ROM / Storage', product.storage],
            ['Battery', product.battery],
          ].filter(([, N]) => N)),
      ...(product.sub ? [['Detail', product.sub]] : []),
    ];
  return (
    <div className="pop">
      <button
        type="button"
        onClick={onBack}
        className="mt-3 flex min-h-[48px] items-center gap-1.5 rounded-full bg-blue-50 px-4 py-2.5 text-[14px] font-extrabold text-[var(--blue)] active:scale-95"
      >
        <ArrowLeftIcon className="h-5 w-5" />
        {' Wapas'}
      </button>
      <section className="relative mt-3 overflow-hidden rounded-[24px] border border-blue-100 bg-white shadow-[0_14px_36px_rgba(11,92,255,.13)]">
        <div className="pointer-events-none absolute -right-10 top-8 h-56 w-56 rounded-full border-[22px] border-blue-100/80" />
        {product.badge && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-red-600 px-2.5 py-1 text-[10px] font-extrabold text-white">
            {product.badge}
          </span>
        )}
        <button
          type="button"
          aria-label="Agli photo dekho"
          onClick={() => setPhotoIndex((photoIndex + 1) % gallery.length)}
          className="pop relative flex min-h-[330px] w-full cursor-pointer items-center justify-center py-6 active:bg-blue-50/40"
        >
          <span key={currentPhoto} className="pop scale-[1.22]">
            <ProductImage
              product={{
                ...product,
                imageKey: currentPhoto,
              }}
              size="large"
            />
          </span>
        </button>
        <div className="relative flex items-center justify-between px-3 pb-3">
          <button
            type="button"
            aria-label="Pichli photo"
            onClick={() => setPhotoIndex((photoIndex - 1 + gallery.length) % gallery.length)}
            className="grid h-10 w-10 place-items-center rounded-full bg-white text-[var(--blue)] shadow active:scale-90"
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <span className="text-[11px] font-extrabold text-[var(--muted)]">
            {'Photo '}
            {Math.min(photoIndex, gallery.length - 1) + 1}
            {' / '}
            {gallery.length}
          </span>
          <button
            type="button"
            aria-label="Agli photo"
            onClick={() => setPhotoIndex((photoIndex + 1) % gallery.length)}
            className="grid h-10 w-10 place-items-center rounded-full bg-white text-[var(--blue)] shadow active:scale-90"
          >
            <ChevronRightIcon className="h-5 w-5" />
          </button>
        </div>
      </section>
      <div className="no-scrollbar -mx-4 mt-3 flex gap-2.5 overflow-x-auto px-4 pb-2">
        {gallery.map((N, Y) => (
          <button
            key={`${N}-${Y}`}
            type="button"
            aria-label={`Photo ${Y + 1} dekho`}
            onClick={() => setPhotoIndex(Y)}
            className={`grid h-[104px] w-[72px] shrink-0 place-items-center overflow-hidden rounded-2xl bg-white active:scale-95 ${Y === photoIndex ? 'ring-[3px] ring-[var(--blue)]' : 'ring-1 ring-[var(--line)]'}`}
          >
            <ProductImage
              product={{
                ...product,
                imageKey: N,
              }}
              size="rail"
            />
          </button>
        ))}
        {product.videoUrl && (
          <a
            href={product.videoUrl}
            target="_blank"
            rel="noopener"
            aria-label="Phone ka video dekho"
            className="flex h-[104px] w-[72px] shrink-0 flex-col items-center justify-center gap-1 rounded-2xl text-white shadow-lg active:scale-95"
            style={{
              background: 'linear-gradient(150deg,#7c3aed,#2563eb)',
            }}
          >
            <PlayIcon className="h-8 w-8 fill-white" />
            <span className="text-[10px] font-extrabold">Video</span>
          </a>
        )}
      </div>
      <div className="mt-2 flex items-center gap-2">
        <span className="text-[14px] font-extrabold italic text-[var(--blue)]">{product.brand}</span>
        <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-extrabold text-[var(--blue)]">
          {product.category}
        </span>
      </div>
      <h1 className="mt-1 flex items-center gap-1.5 text-[28px] font-extrabold leading-tight text-[var(--navy)] [overflow-wrap:anywhere]">
        {product.name} <BadgeCheckIcon className="h-6 w-6 shrink-0 fill-[var(--blue)] text-white" />
      </h1>
      <p className="mt-1 text-[12.5px] font-semibold text-[var(--muted)] [overflow-wrap:anywhere]">
        {product.sub}
      </p>
      <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
        <span className="text-[30px] font-extrabold leading-none text-[var(--navy)]">
          {formatPrice(product.price)}
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-2xl border border-green-100 bg-green-50/70 px-3.5 py-3">
        <ShieldCheckIcon className="h-6 w-6 shrink-0 text-[var(--green)]" />
        <div className="min-w-0 flex-1">
          <div className="text-[13px] font-extrabold text-[var(--green)]">EMI Available — No Cost EMI</div>
          <div className="text-[11.5px] font-semibold text-[var(--muted)]">
            {'Starting at '}
            {formatPrice(Math.round(product.price / 12))}/mo × 12 mahine
          </div>
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => addToCart(product)}
          className="flex min-h-[54px] flex-1 items-center justify-center gap-2 rounded-2xl bg-[var(--blue)] py-3.5 text-[14.5px] font-extrabold text-white shadow-lg shadow-blue-600/35 active:scale-[.98]"
        >
          <ShoppingCartIcon className="h-5 w-5" />
          {' Add to Cart'}
        </button>
        <button
          type="button"
          aria-label="Add to wishlist"
          onClick={toggleWish}
          className="grid w-[54px] shrink-0 place-items-center rounded-2xl border border-[var(--line)] bg-white active:scale-95"
        >
          <HeartIcon className={`h-6 w-6 ${wished ? 'fill-red-500 text-red-500' : 'text-[var(--navy)]'}`} />
        </button>
      </div>
      <div className="mt-2.5 grid grid-cols-2 gap-2">
        <a
          href={whatsappLink(
            shopPhone,
            `Namaste ${shopName}, mujhe ${product.name} (${formatPrice(product.price)}) lena hai. Kya ye available hai?`,
          )}
          target="_blank"
          rel="noopener"
          className="flex min-h-[52px] items-center justify-center gap-1.5 rounded-2xl bg-green-600 px-2 py-3 text-center text-[13.5px] font-extrabold text-white shadow-lg active:scale-[.98]"
        >
          <MessageCircleIcon className="h-5 w-5 shrink-0" />
          {' WhatsApp Order'}
        </a>
        <a
          href={`tel:+${shopPhone.replace(/\D/g, '')}`}
          className="flex min-h-[52px] items-center justify-center gap-1.5 rounded-2xl bg-[var(--navy)] px-2 py-3 text-center text-[13.5px] font-extrabold text-white shadow-lg active:scale-[.98]"
        >
          <PhoneIcon className="h-5 w-5 shrink-0" />
          {' Call Karo'}
        </a>
      </div>
      {product.videoUrl && (
        <a
          href={product.videoUrl}
          target="_blank"
          rel="noopener"
          className="mt-2.5 flex min-h-[52px] items-center justify-center gap-2 rounded-2xl py-3 text-[14px] font-extrabold text-white shadow-lg active:scale-[.98]"
          style={{
            background: 'linear-gradient(90deg,#7c3aed,#db2777)',
          }}
        >
          <PlayIcon className="h-5 w-5 fill-white" />
          {' Is Phone Ka Video Dekho'}
        </a>
      )}
      <section className="mt-5 rounded-[22px] border border-[var(--line)] bg-white p-4 shadow-[0_10px_30px_rgba(10,31,68,.07)]">
        <h2 className="text-[18px] font-extrabold text-[var(--navy)]">Poori Jankari</h2>
        <div className="mt-3 overflow-hidden rounded-2xl border border-[var(--line)]">
          {specRows.map(([N, Y], s) => (
            <div
              key={N}
              className={`flex items-center justify-between gap-3 px-3.5 py-2.5 ${s % 2 ? 'bg-white' : 'bg-blue-50/50'}`}
            >
              <span className="shrink-0 text-[12px] font-extrabold text-[var(--muted)]">{N}</span>
              <span className="min-w-0 text-right text-[13px] font-extrabold text-[var(--navy)] [overflow-wrap:anywhere]">
                {Y}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-3 whitespace-pre-line text-[13.5px] font-medium leading-relaxed text-[var(--ink)] [overflow-wrap:anywhere]">
          {product.details ||
            `${product.name} — ${product.sub}. ${product.specs?.length ? product.specs.map((N) => `${N.label}: ${N.value}`).join(', ') + '. ' : product.ram ? `${product.ram} RAM, ${product.storage} storage aur ${product.battery} battery ke saath. ` : ''}Rate ${formatPrice(product.price)}, EMI ${formatPrice(Math.round(product.price / 12))}/mahina se shuru. 7-day easy exchange aur ${shopName} se free delivery.`}
        </p>
        <div className="mt-3 grid grid-cols-3 gap-1 border-t border-blue-50 pt-3">
          {[
            {
              icon: TruckIcon,
              t: 'Free Delivery',
              s: 'Dukaan se',
            },
            {
              icon: ShieldCheckIcon,
              t: '1 Year',
              s: 'Warranty',
            },
            {
              icon: RefreshCcwIcon,
              t: '7-Day',
              s: 'Easy Exchange',
            },
          ].map(({ icon: N, t: Y, s }) => (
            <div key={Y} className="flex items-center justify-center gap-1.5">
              <N className="h-[18px] w-[18px] shrink-0 text-[var(--navy)]" />
              <span className="text-[9px] font-bold leading-tight text-[var(--navy)]">
                {Y}
                <br />
                <span className="font-semibold text-[var(--muted)]">{s}</span>
              </span>
            </div>
          ))}
        </div>
      </section>
      <section className="mt-5 rounded-[22px] border border-[var(--line)] bg-white p-4 shadow-[0_10px_30px_rgba(10,31,68,.07)]">
        <h2 className="text-[18px] font-extrabold text-[var(--navy)]">📸 Review Photos</h2>
        <p className="mt-1 text-[12px] font-semibold leading-relaxed text-[var(--muted)]">
          Dukaan se beche gaye isi model ke original photos aur videos — product ki asli condition aur sahi
          chalta hai ya nahi, khud dekh lo. Isse bharosa badhta hai. Photo par click karne se badi photo
          khulegi.
        </p>
        {product.reviewPhotoKeys.length === 0 && product.reviewVideoUrls.length === 0 && (
          <p className="mt-3 rounded-2xl bg-blue-50/70 px-3.5 py-4 text-center text-[13px] font-bold text-[var(--muted)]">
            Abhi review photos nahi dale gaye hain.
          </p>
        )}
        {product.reviewPhotoKeys.length > 0 && (
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {product.reviewPhotoKeys.map((N, Y) => (
              <div
                key={`${N}-${Y}`}
                className="relative overflow-hidden rounded-2xl bg-white ring-1 ring-[var(--line)]"
              >
                <button
                  type="button"
                  aria-label={`Review photo ${Y + 1} badi dekho`}
                  onClick={() => setOpenReviewPhoto(Y)}
                  className="block w-full active:scale-[.98]"
                >
                  <ProductImage
                    product={{
                      ...product,
                      imageKey: N,
                    }}
                    size="card"
                  />
                  <span className="absolute bottom-2 left-2 rounded-full bg-black/65 px-2 py-0.5 text-[9.5px] font-extrabold text-white">
                    {'Original Photo '}
                    {Y + 1}
                  </span>
                </button>
                {ownerLoggedIn && (
                  <button
                    type="button"
                    aria-label={`Review photo ${Y + 1} hatao`}
                    disabled={saving}
                    onClick={() =>
                      void save(
                        {
                          reviewPhotoKeys: product.reviewPhotoKeys.filter((s, Ce) => Ce !== Y),
                        },
                        'Review photo hata di',
                      )
                    }
                    className="absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full bg-red-600 text-white shadow-lg active:scale-90 disabled:opacity-50"
                  >
                    <Trash2Icon className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
        {product.reviewVideoUrls.length > 0 && (
          <div className="mt-3 space-y-2">
            {product.reviewVideoUrls.map((N, Y) => (
              <div key={`${N}-${Y}`} className="flex items-stretch gap-2">
                <a
                  href={N}
                  target="_blank"
                  rel="noopener"
                  className="flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-2xl px-3 py-3 text-center text-[13.5px] font-extrabold text-white shadow-lg active:scale-[.98]"
                  style={{
                    background: 'linear-gradient(90deg,#7c3aed,#db2777)',
                  }}
                >
                  <PlayIcon className="h-5 w-5 shrink-0 fill-white" />
                  {' Review Video '}
                  {Y + 1}
                  {' Dekho'}
                </a>
                {ownerLoggedIn && (
                  <button
                    type="button"
                    aria-label={`Review video ${Y + 1} hatao`}
                    disabled={saving}
                    onClick={() =>
                      void save(
                        {
                          reviewVideoUrls: product.reviewVideoUrls.filter((s, Ce) => Ce !== Y),
                        },
                        'Review video hata diya',
                      )
                    }
                    className="grid w-[52px] shrink-0 place-items-center rounded-2xl bg-red-50 text-red-600 ring-1 ring-red-100 active:scale-95 disabled:opacity-50"
                  >
                    <Trash2Icon className="h-5 w-5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
        {ownerLoggedIn && (
          <div className="mt-4 rounded-2xl border-2 border-dashed border-violet-300 bg-violet-50/60 p-3.5">
            <h3 className="flex items-center gap-2 text-[14.5px] font-extrabold text-[var(--navy)]">
              <LockIcon className="h-4 w-4 text-violet-600" />
              {' Owner: Review Photo / Video Jodo'}
            </h3>
            <p className="mt-1.5 text-[12px] font-semibold leading-relaxed text-[var(--muted)]">
              Ye sirf Owner Login ke baad dikhta hai, customer ko nahi. Original photo upload abhi available
              nahi hai — abhi neeche wali photo designs me se chun kar jodo, aur review video ka link dal do.
              Jo jodoge wo sab customer ko yahin dikhega, aur upar wale dustbin button se hata bhi sakte ho.
            </p>
            <div className={`${labelClass} mt-3`}>Review photo jodo</div>
            <div className="flex flex-wrap gap-1.5">
              {PHOTO_OPTIONS.map(([N, Y]) => {
                let s = product.reviewPhotoKeys.includes(N);
                return (
                  <button
                    key={N}
                    type="button"
                    disabled={saving || s}
                    onClick={() =>
                      void save(
                        {
                          reviewPhotoKeys: [...product.reviewPhotoKeys, N],
                        },
                        'Review photo jud gayi — customer ko dikhegi ✅',
                      )
                    }
                    className={`rounded-full px-3 py-2 text-[11.5px] font-extrabold active:scale-95 disabled:opacity-50 ${s ? 'bg-green-100 text-green-700' : 'bg-white text-[var(--blue)] ring-1 ring-blue-100'}`}
                  >
                    {s ? `✓ ${Y}` : `+ ${Y}`}
                  </button>
                );
              })}
            </div>
            <div className="mt-3.5">
              <label className={labelClass}>Review video ka link (YouTube / Instagram)</label>
              <input
                value={reviewVideo}
                onChange={(N) => setReviewVideo(N.target.value)}
                placeholder="https://..."
                className={inputClass}
              />
              <button
                type="button"
                disabled={saving}
                onClick={() => {
                  let N = reviewVideo.trim();
                  if (!/^https:\/\//i.test(N)) {
                    showToast('Review video ka sahi https link dalo');
                    return;
                  }
                  if (product.reviewVideoUrls.includes(N)) {
                    showToast('Ye video pehle se dala hai');
                    return;
                  }
                  (setReviewVideo(''),
                    save(
                      {
                        reviewVideoUrls: [...product.reviewVideoUrls, N],
                      },
                      'Review video jud gaya — customer ko dikhega ✅',
                    ));
                }}
                className="mt-2 min-h-[50px] w-full rounded-xl bg-[var(--blue)] py-3 text-[13.5px] font-extrabold text-white active:scale-[.98] disabled:opacity-60"
              >
                Review Video Jodo
              </button>
            </div>
          </div>
        )}
      </section>
      {openReviewPhoto !== null && product.reviewPhotoKeys[openReviewPhoto] && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 px-4 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]">
          <div className="flex min-h-full items-center justify-center">
            <div className="pop w-full max-w-[400px] rounded-[26px] bg-white p-4 shadow-2xl">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0 text-[15px] font-extrabold text-[var(--navy)] [overflow-wrap:anywhere]">
                  {product.name}
                  {' — Review Photo '}
                  {openReviewPhoto + 1}
                  {' / '}
                  {product.reviewPhotoKeys.length}
                </div>
                <button
                  type="button"
                  aria-label="Badi photo band karo"
                  onClick={() => setOpenReviewPhoto(null)}
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-rose-50 text-black active:scale-90"
                >
                  <XIcon className="h-5 w-5" />
                </button>
              </div>
              <div
                key={product.reviewPhotoKeys[openReviewPhoto]}
                className="pop mt-2 flex min-h-[330px] items-center justify-center overflow-hidden rounded-2xl bg-white py-6"
              >
                <div className="scale-[1.22]">
                  <ProductImage
                    product={{
                      ...product,
                      imageKey: product.reviewPhotoKeys[openReviewPhoto],
                    }}
                    size="large"
                  />
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <button
                  type="button"
                  aria-label="Pichli review photo"
                  onClick={() =>
                    setOpenReviewPhoto(
                      (openReviewPhoto - 1 + product.reviewPhotoKeys.length) % product.reviewPhotoKeys.length,
                    )
                  }
                  className="flex min-h-[48px] items-center gap-1 rounded-full bg-blue-50 px-4 py-2.5 text-[13px] font-extrabold text-[var(--blue)] active:scale-95"
                >
                  <ChevronLeftIcon className="h-5 w-5" />
                  {' Pichli'}
                </button>
                <button
                  type="button"
                  aria-label="Agli review photo"
                  onClick={() => setOpenReviewPhoto((openReviewPhoto + 1) % product.reviewPhotoKeys.length)}
                  className="flex min-h-[48px] items-center gap-1 rounded-full bg-blue-50 px-4 py-2.5 text-[13px] font-extrabold text-[var(--blue)] active:scale-95"
                >
                  {'Agli '}
                  <ChevronRightIcon className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {ownerLoggedIn && (
        <section className="mt-5 rounded-[22px] border-2 border-dashed border-violet-300 bg-violet-50/60 p-4">
          <h2 className="flex items-center gap-2 text-[16px] font-extrabold text-[var(--navy)]">
            <LockIcon className="h-4 w-4 text-violet-600" />
            {' Owner: Is Product Ki Photo / Video Jodo'}
          </h2>
          <p className="mt-1.5 text-[12px] font-semibold leading-relaxed text-[var(--muted)]">
            Ye sirf Owner Login ke baad dikhta hai, customer ko nahi. Apni original photo/video upload abhi
            available nahi hai — abhi neeche wali photo designs me se chun kar gallery me jodo, aur video ka
            link dal do. Jo jodoge wo sab customer ko is page par dikhega.
          </p>
          <div className={`${labelClass} mt-4`}>Gallery me photo jodo</div>
          <div className="flex flex-wrap gap-1.5">
            {PHOTO_OPTIONS.map(([N, Y]) => {
              let s = gallery.includes(N);
              return (
                <button
                  key={N}
                  type="button"
                  disabled={saving || s}
                  onClick={() =>
                    void save(
                      {
                        galleryKeys: [...product.galleryKeys, N],
                      },
                      'Photo gallery me jud gayi ✅',
                    )
                  }
                  className={`rounded-full px-3 py-2 text-[11.5px] font-extrabold active:scale-95 disabled:opacity-50 ${s ? 'bg-green-100 text-green-700' : 'bg-white text-[var(--blue)] ring-1 ring-blue-100'}`}
                >
                  {s ? `✓ ${Y}` : `+ ${Y}`}
                </button>
              );
            })}
          </div>
          {product.galleryKeys.length > 0 && (
            <>
              <div className={`${labelClass} mt-3`}>Jodi hui photo hatao</div>
              <div className="flex flex-wrap gap-1.5">
                {product.galleryKeys.map((N) => (
                  <button
                    key={N}
                    type="button"
                    disabled={saving}
                    onClick={() => {
                      (setPhotoIndex(0),
                        save(
                          {
                            galleryKeys: product.galleryKeys.filter((Y) => Y !== N),
                          },
                          'Photo hata di',
                        ));
                    }}
                    className="flex items-center gap-1 rounded-full bg-red-50 px-3 py-2 text-[11.5px] font-extrabold text-red-600 ring-1 ring-red-100 active:scale-95 disabled:opacity-50"
                  >
                    <Trash2Icon className="h-3.5 w-3.5" /> {PHOTO_OPTIONS.find(([Y]) => Y === N)?.[1] ?? N}
                  </button>
                ))}
              </div>
            </>
          )}
          <div className="mt-4">
            <label className={labelClass}>Video ka link (YouTube / Instagram)</label>
            <input
              value={videoUrl}
              onChange={(N) => setVideoUrl(N.target.value)}
              placeholder="https://..."
              className={inputClass}
            />
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                disabled={saving}
                onClick={() => {
                  let N = videoUrl.trim();
                  if (N && !/^https:\/\//i.test(N)) {
                    showToast('Video ka sahi https link dalo');
                    return;
                  }
                  save(
                    {
                      videoUrl: N,
                    },
                    N ? 'Video jud gaya — customer ko Video button dikhega ✅' : 'Video hata diya',
                  );
                }}
                className="min-h-[50px] flex-1 rounded-xl bg-[var(--blue)] py-3 text-[13.5px] font-extrabold text-white active:scale-95 disabled:opacity-60"
              >
                Video Save Karo
              </button>
              {product.videoUrl && (
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => {
                    (setVideoUrl(''),
                      save(
                        {
                          videoUrl: '',
                        },
                        'Video hata diya',
                      ));
                  }}
                  className="rounded-xl bg-white px-4 py-3 text-[13px] font-extrabold text-red-600 ring-1 ring-red-100 active:scale-95 disabled:opacity-60"
                >
                  Video Hatao
                </button>
              )}
            </div>
          </div>
          <div className="mt-4">
            <label className={labelClass}>Poori Jankari likho (customer ko upar dikhegi)</label>
            <textarea
              value={details}
              onChange={(N) => setDetails(N.target.value)}
              rows={4}
              placeholder="Jaise: Camera, display, processor, box me kya milega — sab yahan likho..."
              className={inputClass}
            />
            <button
              type="button"
              disabled={saving}
              onClick={() =>
                void save(
                  {
                    details: details.trim(),
                  },
                  'Jankari save ho gayi ✅',
                )
              }
              className="mt-2 min-h-[50px] w-full rounded-xl bg-[var(--blue)] py-3 text-[13.5px] font-extrabold text-white active:scale-[.98] disabled:opacity-60"
            >
              Jankari Save Karo
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
