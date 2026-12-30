import { formatPrice } from '../lib/format.js';
import { ProductImage } from './ProductImage.jsx';
import { HeartIcon, ShoppingCartIcon } from 'lucide-react';

export function ProductCard({ p, onOpen, addToCart, wished, toggleWish }) {
  return (
    <article className="overflow-hidden rounded-[18px] border border-[var(--line)] bg-white shadow-[0_6px_18px_rgba(10,31,68,.06)]">
      <button
        type="button"
        aria-label={`${p.name} ka poora page dekho`}
        onClick={onOpen}
        className="block w-full cursor-pointer text-left active:bg-blue-50/60"
      >
        <span className="relative block overflow-hidden bg-white">
          <ProductImage product={p} size="card" />
          {p.badge && (
            <span className="absolute left-2 top-2 rounded-full bg-red-600 px-2 py-0.5 text-[9px] font-extrabold text-white">
              {p.badge}
            </span>
          )}
        </span>
        <span className="block px-3 pt-3">
          <span className="block text-[13.5px] font-extrabold leading-tight text-[var(--navy)] [overflow-wrap:anywhere]">
            {p.name}
          </span>
          <span className="mt-0.5 block truncate text-[10.5px] font-semibold text-[var(--muted)]">
            {p.sub}
          </span>
          {(() => {
            let u = p.specs?.length
              ? p.specs
                  .slice(0, 3)
                  .map((o) => o.value)
                  .join(' • ')
              : [p.ram, p.storage].filter(Boolean).join(' • ');
            return u ? (
              <span className="mt-0.5 block text-[10.5px] font-bold text-[var(--muted)] [overflow-wrap:anywhere]">
                {u}
              </span>
            ) : null;
          })()}
          <span className="mt-1.5 flex flex-wrap items-baseline gap-x-1.5">
            <span className="text-[15px] font-extrabold text-[var(--navy)]">{formatPrice(p.price)}</span>
          </span>
          <span className="mt-1 block text-[10.5px] font-extrabold text-[var(--blue)]">
            👆 Poora page dekhne ke liye click karo →
          </span>
        </span>
      </button>
      <div className="flex gap-1.5 px-3 pb-3 pt-2">
        <button
          type="button"
          onClick={(u) => {
            (u.stopPropagation(), addToCart(p));
          }}
          className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-[var(--blue)] py-2 text-[11px] font-extrabold text-white active:scale-95"
        >
          <ShoppingCartIcon className="h-3.5 w-3.5" />
          {' Add to Cart'}
        </button>
        <button
          type="button"
          aria-label={`Wishlist ${p.name}`}
          onClick={(u) => {
            (u.stopPropagation(), toggleWish());
          }}
          className="grid w-9 place-items-center rounded-lg border border-[var(--line)] active:scale-95"
        >
          <HeartIcon className={`h-4 w-4 ${wished ? 'fill-red-500 text-red-500' : ''}`} />
        </button>
      </div>
    </article>
  );
}
