import { formatPrice, whatsappLink } from '../lib/format.js';
import { ProductImage } from './ProductImage.jsx';
import {
  ArrowLeftIcon,
  HeartIcon,
  MessageCircleIcon,
  MinusIcon,
  PlusIcon,
  ShoppingCartIcon,
  Trash2Icon,
  XIcon,
} from 'lucide-react';

export function CartSheet({
  kind,
  cartList,
  favList,
  cartTotal,
  shopPhone,
  shopName,
  close,
  openDetail,
  addToCart,
  toggleWish,
  setQty,
  goShop,
  embedded = false,
}) {
  let isCart = kind === 'cart',
    orderText = `Namaste ${shopName}, mujhe ye order karna hai:
${cartList.map(({ p: M, qty: d }) => `• ${M.name} x ${d} — ${formatPrice(M.price * d)}`).join(`
`)}
Total Bill: ${formatPrice(cartTotal)}`,
    content = (
      <>
        <div className="flex items-center gap-2">
          {!embedded && (
            <button
              type="button"
              aria-label="Wapas"
              onClick={close}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blue-50 text-[var(--blue)] active:scale-90"
            >
              <ArrowLeftIcon className="h-5 w-5" />
            </button>
          )}
          {embedded ? (
            <h1 className="min-w-0 flex-1 text-[26px] font-extrabold text-[var(--navy)]">
              {isCart ? '🛒 Mera Cart' : '❤️ Meri Wishlist'}
            </h1>
          ) : (
            <h2 className="min-w-0 flex-1 text-[22px] font-extrabold text-[var(--navy)]">
              {isCart ? '🛒 Mera Cart' : '❤️ Mere Favourite'}
            </h2>
          )}
          {!embedded && (
            <button
              type="button"
              aria-label="Band karo"
              onClick={close}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-rose-50 text-black active:scale-90"
            >
              <XIcon className="h-5 w-5" />
            </button>
          )}
        </div>
        {isCart && cartList.length === 0 && (
          <div className="py-10 text-center">
            <div className="text-[44px]">🛒</div>
            <p className="mt-2 text-[16px] font-extrabold text-[var(--navy)]">Cart khali hai</p>
            <p className="mt-1 text-[12.5px] font-semibold text-[var(--muted)]">
              Kisi phone par Add to Cart dabao, wo yahan dikhega.
            </p>
            <button
              type="button"
              onClick={goShop}
              className="mt-4 min-h-[50px] rounded-2xl bg-[var(--blue)] px-6 py-3 text-[14px] font-extrabold text-white active:scale-95"
            >
              🛍️ Shop Dekho
            </button>
          </div>
        )}
        {!isCart && favList.length === 0 && (
          <div className="py-10 text-center">
            <div className="text-[44px]">❤️</div>
            <p className="mt-2 text-[16px] font-extrabold text-[var(--navy)]">Abhi koi favourite nahi hai</p>
            <p className="mt-1 text-[12.5px] font-semibold text-[var(--muted)]">
              Kisi phone par dil ❤️ dabao, wo yahan dikhega.
            </p>
            <button
              type="button"
              onClick={goShop}
              className="mt-4 min-h-[50px] rounded-2xl bg-[var(--blue)] px-6 py-3 text-[14px] font-extrabold text-white active:scale-95"
            >
              🛍️ Shop Dekho
            </button>
          </div>
        )}
        {isCart && cartList.length > 0 && (
          <>
            <div className="mt-4 space-y-2.5">
              {cartList.map(({ p: M, qty: d }) => (
                <div
                  key={M.id}
                  className="flex items-center gap-2.5 rounded-2xl border border-[var(--line)] p-2.5"
                >
                  <button
                    type="button"
                    aria-label={`${M.name} ka poora page dekho`}
                    onClick={() => openDetail(M)}
                    className="flex min-w-0 flex-1 items-center gap-2.5 text-left active:scale-[.99]"
                  >
                    <span className="grid h-[76px] w-[54px] shrink-0 place-items-center overflow-hidden rounded-xl bg-white">
                      <ProductImage product={M} size="rail" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13.5px] font-extrabold leading-tight text-[var(--navy)] [overflow-wrap:anywhere]">
                        {M.name}
                      </span>
                      <span className="mt-0.5 block truncate text-[10.5px] font-semibold text-[var(--muted)]">
                        {M.sub}
                      </span>
                      <span className="mt-1 block text-[14px] font-extrabold text-[var(--navy)]">
                        {formatPrice(M.price)}{' '}
                        <span className="text-[11px] font-bold text-[var(--muted)]">
                          {'x '}
                          {d}
                          {' = '}
                          {formatPrice(M.price * d)}
                        </span>
                      </span>
                    </span>
                  </button>
                  <div className="flex shrink-0 flex-col items-center gap-1.5">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        aria-label={`${M.name} ek kam karo`}
                        onClick={() => setQty(M.id, d - 1)}
                        className="grid h-8 w-8 place-items-center rounded-full bg-blue-50 text-[var(--blue)] active:scale-90"
                      >
                        <MinusIcon className="h-4 w-4" />
                      </button>
                      <span className="min-w-[20px] text-center text-[13px] font-extrabold text-[var(--navy)]">
                        {d}
                      </span>
                      <button
                        type="button"
                        aria-label={`${M.name} ek aur badhao`}
                        onClick={() => setQty(M.id, d + 1)}
                        className="grid h-8 w-8 place-items-center rounded-full bg-blue-50 text-[var(--blue)] active:scale-90"
                      >
                        <PlusIcon className="h-4 w-4" />
                      </button>
                    </div>
                    <button
                      type="button"
                      aria-label={`${M.name} cart se hatao`}
                      onClick={() => setQty(M.id, 0)}
                      className="grid h-8 w-8 place-items-center rounded-full bg-red-50 text-red-600 active:scale-90"
                    >
                      <Trash2Icon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-2xl bg-blue-50/70 p-4">
              <h3 className="text-[16px] font-extrabold text-[var(--navy)]">🧾 Bill</h3>
              <div className="mt-2 space-y-1.5">
                {cartList.map(({ p: M, qty: d }) => (
                  <div
                    key={M.id}
                    className="flex items-baseline justify-between gap-3 text-[12.5px] font-semibold text-[var(--muted)]"
                  >
                    <span className="min-w-0 [overflow-wrap:anywhere]">
                      {M.name}
                      {' x '}
                      {d}
                    </span>
                    <span className="shrink-0 font-extrabold text-[var(--navy)]">
                      {formatPrice(M.price * d)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-3 border-t-2 border-dashed border-blue-200 pt-3">
                <span className="text-[15px] font-extrabold text-[var(--navy)]">Total Bill</span>
                <span className="text-[24px] font-extrabold leading-none text-[var(--navy)]">
                  {formatPrice(cartTotal)}
                </span>
              </div>
            </div>
            <a
              href={whatsappLink(shopPhone, orderText)}
              target="_blank"
              rel="noopener"
              className="mt-3 flex min-h-[56px] items-center justify-center gap-2 rounded-2xl bg-green-600 px-3 py-3.5 text-center text-[15px] font-extrabold text-white shadow-lg active:scale-[.98]"
            >
              <MessageCircleIcon className="h-5 w-5 shrink-0" />
              {' WhatsApp par Order Karen'}
            </a>
          </>
        )}
        {!isCart && favList.length > 0 && (
          <div className="mt-4 space-y-2.5">
            {favList.map((M) => (
              <div key={M.id} className="rounded-2xl border border-[var(--line)] p-2.5">
                <button
                  type="button"
                  aria-label={`${M.name} ka poora page dekho`}
                  onClick={() => openDetail(M)}
                  className="flex w-full items-center gap-2.5 text-left active:scale-[.99]"
                >
                  <span className="grid h-[76px] w-[54px] shrink-0 place-items-center overflow-hidden rounded-xl bg-white">
                    <ProductImage product={M} size="rail" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13.5px] font-extrabold leading-tight text-[var(--navy)] [overflow-wrap:anywhere]">
                      {M.name}
                    </span>
                    <span className="mt-0.5 block truncate text-[10.5px] font-semibold text-[var(--muted)]">
                      {M.sub}
                    </span>
                    <span className="mt-1 flex flex-wrap items-baseline gap-x-1.5">
                      <span className="text-[15px] font-extrabold text-[var(--navy)]">
                        {formatPrice(M.price)}
                      </span>
                    </span>
                  </span>
                </button>
                <div className="mt-2 flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => addToCart(M)}
                    className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--blue)] py-2.5 text-[12.5px] font-extrabold text-white active:scale-95"
                  >
                    <ShoppingCartIcon className="h-4 w-4" />
                    {' Add to Cart'}
                  </button>
                  <button
                    type="button"
                    aria-label={`${M.name} favourite se hatao`}
                    onClick={() => toggleWish(M.id)}
                    className="grid w-12 shrink-0 place-items-center rounded-xl border border-[var(--line)] active:scale-95"
                  >
                    <HeartIcon className="h-5 w-5 fill-red-500 text-red-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </>
    );
  if (embedded)
    return (
      <section className="pop mt-4 rounded-[24px] border border-[var(--line)] bg-white p-4 shadow-[0_10px_30px_rgba(10,31,68,.07)]">
        {content}
      </section>
    );
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]">
      <div className="flex min-h-full items-start justify-center">
        <div className="pop w-full max-w-[430px] rounded-[24px] bg-white p-4 shadow-2xl">{content}</div>
      </div>
    </div>
  );
}
