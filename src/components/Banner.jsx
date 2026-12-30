import { BANNER_DESIGNS, bannerPhoto, pickBannerDesign } from '../lib/banners.js';

export function BannerImage({ bannerKey }) {
  return (
    <img
      key={bannerKey}
      src={bannerPhoto(bannerKey)}
      alt=""
      aria-hidden
      draggable={false}
      className="pop pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
    />
  );
}
export function BannerPreview({ banner }) {
  let n = pickBannerDesign(banner.title, banner.subtitle, banner.tag),
    t = BANNER_DESIGNS[n];
  return (
    <div>
      <div
        className="relative flex min-h-[196px] overflow-hidden rounded-[22px] shadow-lg shadow-blue-900/25"
        style={{
          background: t.gradient,
        }}
      >
        <BannerImage key={n} bannerKey={n} small />
        <div className="absolute inset-0 bg-gradient-to-r from-[#031a4a]/60 via-[#031a4a]/15 to-transparent" />
        <div className="relative flex flex-col px-4 py-4 text-white">
          <span className="w-max max-w-full rounded-full bg-white/20 px-2.5 py-1 text-[9px] font-extrabold tracking-[.16em]">
            {banner.tag || 'OFFER'}
          </span>
          <div className="mt-2 max-w-[220px] text-[23px] font-extrabold leading-[1.1] [overflow-wrap:anywhere]">
            {banner.title || 'Banner ka title yahan dikhega'}
          </div>
          <p className="mt-1.5 max-w-[230px] text-[11.5px] font-semibold leading-relaxed text-blue-100 [overflow-wrap:anywhere]">
            {banner.subtitle || 'Neeche wali line yahan dikhegi'}
          </p>
          <span className="min-h-3 flex-1" />
          <span className="w-max rounded-full bg-white px-4 py-2 text-[12px] font-extrabold text-[var(--blue-dark)] shadow">
            Shop Now →
          </span>
        </div>
      </div>
      <p className="mt-1.5 text-[11.5px] font-bold leading-relaxed text-[var(--muted)]">
        {'✨ Background design automatic lagega — abhi '}
        <span className="text-[var(--blue)]">{t.label}</span>
        {' laga hai. Jo likhoge, design khud badal jayega, photo dalne ki zaroorat nahi.'}
      </p>
    </div>
  );
}
