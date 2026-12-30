import { BannerImage } from './components/Banner.jsx';
import { CartSheet } from './components/CartSheet.jsx';
import { ChatWindow } from './components/ChatWindow.jsx';
import { NotificationsDialog } from './components/NotificationsDialog.jsx';
import { ProductCard } from './components/ProductCard.jsx';
import { ProductImage } from './components/ProductImage.jsx';
import { ShopLogo } from './components/ShopLogo.jsx';
import { api } from './lib/api.js';
import { BANNER_DESIGNS, pickBannerDesign } from './lib/banners.js';
import { HOME_BRANDS, SHOP_CATEGORIES } from './lib/catalog.js';
import { formatPrice, scrollToSection } from './lib/format.js';
import { ProductPage } from './pages/ProductPage.jsx';
import { ProfilePage } from './pages/ProfilePage.jsx';
import { RepairPage } from './pages/RepairPage.jsx';
import {
  BadgeCheckIcon,
  BatteryFullIcon,
  BellIcon,
  BotIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CpuIcon,
  HardDriveIcon,
  HeartIcon,
  LogOutIcon,
  MenuIcon,
  MoonIcon,
  MousePointerClickIcon,
  RefreshCcwIcon,
  SearchIcon,
  ShieldCheckIcon,
  ShoppingCartIcon,
  SlidersHorizontalIcon,
  StoreIcon,
  SunIcon,
  TruckIcon,
  XIcon,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';

export function App() {
  let [shop, setShop] = useState(null),
    [loadError, setLoadError] = useState(''),
    [tab, setTab] = useState('Home'),
    [selectedId, setSelectedId] = useState('vivo-y200'),
    [brandTab, setBrandTab] = useState('All'),
    [cart, setCart] = useState({}),
    [sheet, setSheet] = useState(null),
    [wishlist, setWishlist] = useState(new Set()),
    [homeSearch, setHomeSearch] = useState(''),
    [shopSearch, setShopSearch] = useState(''),
    [shopCategory, setShopCategory] = useState('All'),
    [priceFilter, setPriceFilter] = useState('All'),
    [filterOpen, setFilterOpen] = useState(false),
    [toast, setToast] = useState(''),
    [justAdded, setJustAdded] = useState(false),
    [emiOpen, setEmiOpen] = useState(false),
    [bannerIndex, setBannerIndex] = useState(0),
    [chatOpen, setChatOpen] = useState(false),
    [darkMode, setDarkMode] = useState(false),
    [menuOpen, setMenuOpen] = useState(false),
    [notificationsOpen, setNotificationsOpen] = useState(false),
    [dashboardOpen, setDashboardOpen] = useState(false),
    [openProductId, setOpenProductId] = useState(null),
    [pendingReviews, setPendingReviews] = useState([]),
    [repairs, setRepairs] = useState([]),
    toastTimer = useRef(undefined),
    searchInput = useRef(null),
    showToast = (y) => {
      (setToast(y),
        window.clearTimeout(toastTimer.current),
        (toastTimer.current = window.setTimeout(() => setToast(''), 3200)));
    },
    reload = async () => {
      try {
        setLoadError('');
        let y = await api.getState();
        setShop({
          isOwner: !!y?.isOwner,
          ownerUsername: y?.ownerUsername || '',
          settings: {
            shopName: y?.settings?.shopName || 'Mobile Shop',
            ownerName: y?.settings?.ownerName || '',
            about: y?.settings?.about || '',
            location: y?.settings?.location || '',
            phone: y?.settings?.phone || '',
            logoKey: y?.settings?.logoKey || 'purple',
            logoSize: y?.settings?.logoSize ?? 46,
            logoOffsetX: y?.settings?.logoOffsetX ?? 0,
            logoOffsetY: y?.settings?.logoOffsetY ?? 0,
            ownerPhotoKey: y?.settings?.ownerPhotoKey || 'businessman',
            instagramUrl: y?.settings?.instagramUrl || '',
            youtubeUrl: y?.settings?.youtubeUrl || '',
          },
          products: (Array.isArray(y?.products) ? y.products : []).map((H) => ({
            ...H,
            name: H?.name || 'Mobile',
            brand: H?.brand || '',
            category: H?.category || 'Mobiles',
            sub: H?.sub || '',
            price: H?.price ?? 0,
            mrp: H?.price ?? 0,
            ram: H?.ram || '',
            storage: H?.storage || '',
            battery: H?.battery || '',
            badge: H?.badge || '',
            imageKey: H?.imageKey || 'css-dark',
            details: H?.details || '',
            videoUrl: H?.videoUrl || '',
            galleryKeys: Array.isArray(H?.galleryKeys) ? H.galleryKeys : [],
            reviewPhotoKeys: Array.isArray(H?.reviewPhotoKeys) ? H.reviewPhotoKeys : [],
            reviewVideoUrls: Array.isArray(H?.reviewVideoUrls) ? H.reviewVideoUrls : [],
            specs: Array.isArray(H?.specs)
              ? H.specs.filter(
                  (I) =>
                    I &&
                    typeof I.label === 'string' &&
                    typeof I.value === 'string' &&
                    I.label.trim().toLowerCase() !== 'processor',
                )
              : [],
          })),
          banners: (Array.isArray(y?.banners) ? y.banners : []).map((H) => ({
            ...H,
            title: H?.title || '',
            subtitle: H?.subtitle || '',
            tag: H?.tag || '',
            imageKey: H?.imageKey || 'auto-phones',
          })),
          approvedReviews: Array.isArray(y?.approvedReviews) ? y.approvedReviews : [],
          chatQa: Array.isArray(y?.chatQa) ? y.chatQa : [],
          repairOffers: Array.isArray(y?.repairOffers) ? y.repairOffers : [],
          pendingReviewCount: y?.pendingReviewCount ?? 0,
          repairCount: y?.repairCount ?? 0,
        });
      } catch {
        setLoadError('Dukaan ka data load nahi hua. Internet check karke phir try karo.');
      }
    };
  (useEffect(() => {
    reload();
  }, []),
    useEffect(() => {
      let y = darkMode ? 'only dark' : 'only light';
      document.documentElement.style.colorScheme = y;
      let H = document.querySelector('meta[name="color-scheme"]');
      if (!H) ((H = document.createElement('meta')), (H.name = 'color-scheme'), document.head.appendChild(H));
      H.content = y;
    }, [darkMode]));
  let products = shop?.products ?? [],
    phones = products.filter((y) => y.category === 'Mobiles' || y.category === 'Second Hand'),
    banners = shop?.banners ?? [],
    brandPhones = brandTab === 'All' ? phones : phones.filter((y) => y.brand === brandTab),
    brandTabs = [
      ...HOME_BRANDS,
      ...Array.from(new Set(phones.map((y) => y.brand).filter((y) => !HOME_BRANDS.includes(y)))),
    ],
    selected = brandPhones.find((y) => y.id === selectedId) ?? brandPhones[0] ?? phones[0],
    isOwner = !!shop?.isOwner;
  useEffect(() => {
    if (!notificationsOpen || !isOwner) return;
    api
      .listRepairs()
      .then(setRepairs)
      .catch(() => showToast('Repair requests load nahi hui — popup band karke phir kholo'));
  }, [notificationsOpen, isOwner]);
  useEffect(() => {
    if (banners.length < 2) return;
    let y = window.setInterval(() => setBannerIndex((H) => (H + 1) % banners.length), 4000);
    return () => window.clearInterval(y);
  }, [banners.length]);
  let matchesSearch = (y) => {
      let H = homeSearch.trim().toLowerCase(),
        I = !H || `${y.brand} ${y.name} ${y.sub}`.toLowerCase().includes(H),
        en =
          priceFilter === 'All' ||
          (priceFilter === 'Under ₹15,000' && y.price < 15000) ||
          (priceFilter === '₹15,000 – ₹25,000' && y.price >= 15000 && y.price <= 25000) ||
          (priceFilter === 'Above ₹25,000' && y.price > 25000);
      return I && en;
    },
    matchCount = useMemo(() => phones.filter(matchesSearch).length, [products, homeSearch, priceFilter]),
    selectPhone = (y) => {
      (setSelectedId(y.id), setJustAdded(false), setEmiOpen(false));
    },
    stepPhone = (y) => {
      if (!selected || brandPhones.length === 0) return;
      let H = brandPhones.findIndex((I) => I.id === selected.id);
      selectPhone(brandPhones[(H + y + brandPhones.length) % brandPhones.length]);
    },
    pickBrand = (y) => {
      if (y === 'All') {
        (setBrandTab('All'), showToast('Saare phones dikha rahe hain'));
        return;
      }
      let H = phones.filter((I) => I.brand === y);
      if (H.length === 0) {
        showToast(`${y} ke phones abhi nahi hain`);
        return;
      }
      (setBrandTab(y),
        selectPhone(H[0]),
        showToast(
          y === 'Second Hand' ? 'Second Hand phones dikha rahe hain' : `Sirf ${y} ke phones dikha rahe hain`,
        ));
    },
    toggleWish = (y) =>
      setWishlist((H) => {
        let I = new Set(H);
        if (I.has(y)) (I.delete(y), showToast('Wishlist se hata diya'));
        else (I.add(y), showToast('Wishlist me add ho gaya ❤️'));
        return I;
      }),
    addToCart = (y) => {
      if (
        (setCart((H) => ({
          ...H,
          [y.id]: (H[y.id] ?? 0) + 1,
        })),
        selected && y.id === selected.id)
      )
        setJustAdded(true);
      showToast(`${y.name} cart me add ho gaya 🛒`);
    },
    setQty = (y, H) =>
      setCart((I) => {
        let en = {
          ...I,
        };
        if (H <= 0) delete en[y];
        else en[y] = H;
        return en;
      }),
    goTab = (y) => {
      (setSheet(null),
        setOpenProductId(null),
        setTab(y),
        window.scrollTo({
          top: 0,
        }));
    },
    openProduct = (y) => {
      (setSheet(null),
        setSelectedId(y.id),
        setOpenProductId(y.id),
        window.scrollTo({
          top: 0,
        }));
    },
    openedProduct = openProductId ? (products.find((y) => y.id === openProductId) ?? null) : null,
    onDashboardLogin = async () => {
      await reload();
      setDashboardOpen(true);
      showToast('Login ho gaya ✅ Ab banner, mobile, rate — sab badlo');
      scrollToSection('profile-login');
    },
    logout = async () => {
      try {
        await api.logout();
      } catch {
        showToast('Logout nahi hua — internet check karke phir try karo');
        return;
      }
      setDashboardOpen(false);
      setNotificationsOpen(false);
      setPendingReviews([]);
      setRepairs([]);
      setMenuOpen(false);
      await reload();
      showToast('Logout ho gaya 👋 Ab phir se Login karna padega');
    },
    openBell = () => {
      setMenuOpen(false);
      setNotificationsOpen(true);
    },
    shopProducts = products.filter(
      (y) =>
        (shopCategory === 'All' || y.category === shopCategory) &&
        (!shopSearch.trim() ||
          `${y.brand} ${y.name} ${y.sub} ${y.category}`
            .toLowerCase()
            .includes(shopSearch.trim().toLowerCase())),
    ),
    cartList = products
      .filter((y) => (cart[y.id] ?? 0) > 0)
      .map((y) => ({
        p: y,
        qty: cart[y.id],
      })),
    cartCount = cartList.reduce((y, H) => y + H.qty, 0),
    cartTotal = cartList.reduce((y, H) => y + H.p.price * H.qty, 0),
    wishProducts = products.filter((y) => wishlist.has(y.id));
  return (
    <div
      data-safe-area-inset-root
      className={`min-h-screen overflow-x-clip ${darkMode ? 'dark-mode' : ''}`}
      style={{
        boxSizing: 'border-box',
        paddingTop: 'var(--safe-area-inset-top)',
        background: darkMode
          ? 'linear-gradient(160deg,#020617 0%,#0f172a 40%,#111c30 65%,#1e3a5f 130%)'
          : '#ffffff',
      }}
    >
      <div className="relative mx-auto min-h-screen w-full max-w-[430px] bg-[var(--surface)] shadow-[0_0_60px_rgba(11,92,255,.25)]">
        <main className="px-4 pb-32 pt-3">
          <header className="relative -mx-4 border-b border-rose-100 bg-white px-3 pb-2.5 pt-1">
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Menu"
                onClick={() => setMenuOpen((y) => !y)}
                className="grid h-11 w-6 shrink-0 place-items-center text-black active:scale-90"
              >
                {menuOpen ? <XIcon className="h-7 w-7" /> : <MenuIcon className="h-7 w-7" />}
              </button>
              <button
                type="button"
                aria-label="Home par jao"
                onClick={() => {
                  (setMenuOpen(false), goTab('Home'));
                }}
                className="flex min-w-0 flex-1 items-center gap-1.5 text-left active:scale-[.98]"
              >
                <ShopLogo
                  logoKey={shop?.settings.logoKey ?? 'purple'}
                  shopName={shop?.settings.shopName ?? 'Mobile Shop'}
                  size={shop?.settings.logoSize ?? 46}
                  offsetX={shop?.settings.logoOffsetX ?? 0}
                  offsetY={shop?.settings.logoOffsetY ?? 0}
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[10.5px] font-extrabold uppercase leading-[1.12] tracking-tight text-black [overflow-wrap:anywhere]">
                    {shop?.settings.shopName ?? 'Mobile Shop'}
                  </span>
                  <span className="mt-0.5 block whitespace-nowrap text-[8.5px] font-extrabold uppercase tracking-[.14em] text-red-600">
                    Design 3
                  </span>
                </span>
              </button>
              <button
                type="button"
                aria-label="Notifications"
                onClick={() => void openBell()}
                className="relative grid h-[40px] w-[40px] shrink-0 place-items-center rounded-full bg-[#222] text-white shadow-md active:scale-95"
              >
                <BellIcon className="h-[20px] w-[20px]" />
                {(shop?.pendingReviewCount ?? 0) > 0 && (
                  <span className="absolute -left-1 -top-1 grid h-[20px] min-w-[20px] place-items-center rounded-full bg-green-500 px-1 text-[11px] font-extrabold text-white">
                    {shop.pendingReviewCount}
                  </span>
                )}
                {(shop?.repairCount ?? 0) > 0 && (
                  <span className="absolute -right-1 -top-1 grid h-[20px] min-w-[20px] place-items-center rounded-full bg-red-500 px-1 text-[11px] font-extrabold text-white">
                    {shop.repairCount}
                  </span>
                )}
              </button>
              <button
                type="button"
                aria-label="Favourite"
                onClick={() => {
                  (setMenuOpen(false), setSheet('fav'));
                }}
                className={`relative ${isOwner ? 'hidden' : 'grid'} h-[42px] w-[42px] shrink-0 place-items-center rounded-full bg-rose-50 text-black active:scale-95`}
              >
                <HeartIcon
                  className={`h-[22px] w-[22px] ${wishlist.size > 0 ? 'fill-red-500 text-red-500' : ''}`}
                />
                {wishlist.size > 0 && (
                  <span
                    key={wishlist.size}
                    className="pop absolute -right-1 -top-1 grid h-[20px] min-w-[20px] place-items-center rounded-full bg-red-600 px-1 text-[11px] font-extrabold text-white"
                  >
                    {wishlist.size}
                  </span>
                )}
              </button>
              <button
                type="button"
                aria-label="Cart"
                onClick={() => {
                  (setMenuOpen(false), setSheet('cart'));
                }}
                className="relative grid h-[40px] w-[40px] shrink-0 place-items-center rounded-full bg-rose-50 text-black active:scale-95"
              >
                <ShoppingCartIcon className="h-[21px] w-[21px]" />
                {cartCount > 0 && (
                  <span
                    key={cartCount}
                    className="pop absolute -right-1 -top-1 grid h-[20px] min-w-[20px] place-items-center rounded-full bg-red-600 px-1 text-[11px] font-extrabold text-white"
                  >
                    {cartCount}
                  </span>
                )}
              </button>
              {isOwner && (
                <button
                  type="button"
                  aria-label="Logout karo"
                  onClick={logout}
                  className="pop flex h-[40px] shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#d90429] px-2 text-[12.5px] font-extrabold text-white shadow-md active:scale-95"
                >
                  <LogOutIcon className="h-4 w-4 shrink-0" />
                  {' Logout'}
                </button>
              )}
              <button
                type="button"
                aria-label={darkMode ? 'Dark Mode OFF karo' : 'Dark Mode ON karo'}
                aria-pressed={darkMode}
                onClick={() => {
                  (setMenuOpen(false),
                    setDarkMode(!darkMode),
                    showToast(darkMode ? 'Dark Mode OFF ☀️ White mode aa gaya' : 'Dark Mode ON 🌙'));
                }}
                className={`relative ${isOwner ? 'hidden' : 'grid'} h-[42px] w-[42px] shrink-0 place-items-center rounded-full bg-rose-50 text-black active:scale-95`}
              >
                {darkMode ? (
                  <SunIcon className="pop h-[22px] w-[22px] text-amber-400" />
                ) : (
                  <MoonIcon className="pop h-[22px] w-[22px]" />
                )}
              </button>
            </div>
            {menuOpen && (
              <div className="pop absolute inset-x-3 top-full z-40 mt-1 overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-2xl">
                {['Home', 'Shop', 'Repair', 'Cart', 'Wishlist', 'Profile'].map((y) => (
                  <button
                    key={y}
                    type="button"
                    onClick={() => {
                      (setMenuOpen(false), goTab(y));
                    }}
                    className={`block w-full px-4 py-3 text-left text-[14px] font-extrabold active:bg-rose-50 ${tab === y ? 'text-red-600' : 'text-black'}`}
                  >
                    {y}
                  </button>
                ))}
              </div>
            )}
          </header>
          {!shop && !loadError && (
            <div className="py-20 text-center text-[14px] font-bold text-[var(--muted)]">
              Dukaan khul rahi hai…
            </div>
          )}
          {loadError && (
            <div className="mt-8 rounded-2xl border border-red-100 bg-red-50 p-4 text-center">
              <p className="text-[13px] font-bold text-red-700">{loadError}</p>
              <button
                onClick={() => void reload()}
                className="mt-3 rounded-full bg-[var(--blue)] px-5 py-2 text-[13px] font-extrabold text-white"
              >
                Phir Try Karo
              </button>
            </div>
          )}
          {shop && !openedProduct && tab === 'Home' && !selected && (
            <div className="mt-8 rounded-2xl border border-[var(--line)] bg-white p-5 text-center">
              <p className="text-[16px] font-extrabold text-[var(--navy)]">Page khul gaya hai ✓</p>
              <p className="mt-1 text-[12.5px] font-semibold text-[var(--muted)]">
                Abhi Home par dikhane ke liye koi mobile nahi hai.
              </p>
              <button
                type="button"
                onClick={() => goTab('Shop')}
                className="mt-4 min-h-[50px] rounded-2xl bg-[var(--blue)] px-6 py-3 text-[14px] font-extrabold text-white active:scale-95"
              >
                🛍️ Shop Dekho
              </button>
            </div>
          )}
          {shop && openedProduct && (
            <ProductPage
              key={openedProduct.id}
              product={openedProduct}
              shopPhone={shop.settings.phone}
              shopName={shop.settings.shopName}
              ownerLoggedIn={isOwner}
              onBack={() => {
                (setOpenProductId(null),
                  window.scrollTo({
                    top: 0,
                  }));
              }}
              addToCart={addToCart}
              wished={wishlist.has(openedProduct.id)}
              toggleWish={() => toggleWish(openedProduct.id)}
              showToast={showToast}
              reload={reload}
            />
          )}
          {shop && !openedProduct && tab === 'Home' && selected && (
            <>
              <div className="relative mt-3.5">
                <div className="flex items-center gap-2 rounded-full border border-[var(--line)] bg-white py-1.5 pl-3.5 pr-1.5 shadow-[0_4px_18px_rgba(10,31,68,.07)]">
                  <SearchIcon className="h-4 w-4 shrink-0 text-[var(--muted)]" />
                  <input
                    ref={searchInput}
                    value={homeSearch}
                    onChange={(y) => setHomeSearch(y.target.value)}
                    onKeyDown={(y) => {
                      if (y.key === 'Enter') {
                        let H = phones.find(matchesSearch);
                        if (H) (setBrandTab('All'), selectPhone(H), showToast(H.name));
                        else showToast('Koi phone nahi mila');
                      }
                    }}
                    placeholder="Search phones, brands, accessories..."
                    className="min-w-0 flex-1 bg-transparent text-[13px] font-medium text-black outline-none placeholder:text-[#98a2b3]"
                  />
                  <button
                    onClick={() => setFilterOpen((y) => !y)}
                    className="flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--blue)] px-3.5 py-2 text-[12px] font-bold text-white shadow-md shadow-blue-600/30 active:scale-95"
                  >
                    <SlidersHorizontalIcon className="h-3.5 w-3.5" />
                    {' Filter'}
                  </button>
                </div>
                {filterOpen && (
                  <div className="absolute inset-x-0 top-full z-30 mt-2 rounded-2xl border border-[var(--line)] bg-white p-3 shadow-xl">
                    <div className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-[var(--muted)]">
                      Price filter
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {['All', 'Under ₹15,000', '₹15,000 – ₹25,000', 'Above ₹25,000'].map((y) => (
                        <button
                          key={y}
                          onClick={() => {
                            (setPriceFilter(y),
                              setFilterOpen(false),
                              showToast(y === 'All' ? 'Saare phones dikha rahe hain' : y + ' wale phones'));
                          }}
                          className={`rounded-full px-3 py-1.5 text-[12px] font-bold ${priceFilter === y ? 'bg-[var(--blue)] text-white' : 'bg-[var(--soft)] text-[var(--navy)]'}`}
                        >
                          {y}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {(homeSearch || priceFilter !== 'All') && (
                  <div className="mt-2 flex items-center justify-between px-1 text-[11px] font-semibold text-[var(--muted)]">
                    <span>
                      {matchCount}
                      {' phone mile'}
                    </span>
                    <button
                      className="font-bold text-[var(--blue)]"
                      onClick={() => {
                        (setHomeSearch(''), setPriceFilter('All'));
                      }}
                    >
                      Clear karo
                    </button>
                  </div>
                )}
              </div>
              {banners.length > 0 &&
                (() => {
                  let y = banners[bannerIndex % banners.length],
                    H = pickBannerDesign(y.title, y.subtitle, y.tag),
                    I = BANNER_DESIGNS[H];
                  return (
                    <section
                      onClick={() => goTab('Shop')}
                      className="relative mt-4 flex min-h-[232px] cursor-pointer overflow-hidden rounded-[24px] shadow-lg shadow-blue-900/25"
                      style={{
                        background: I.gradient,
                      }}
                    >
                      <BannerImage key={y.id} bannerKey={H} />
                      <div className="absolute inset-0 bg-gradient-to-r from-[#031a4a]/60 via-[#031a4a]/15 to-transparent" />
                      <div className="relative flex flex-col px-4 py-5 text-white">
                        <span className="w-max max-w-full rounded-full bg-white/20 px-3 py-1.5 text-[9.5px] font-extrabold tracking-[.16em]">
                          {y.tag || 'OFFER'}
                        </span>
                        <div key={y.id} className="pop">
                          <div className="mt-3 max-w-[238px] text-[27px] font-extrabold leading-[1.1] [overflow-wrap:anywhere]">
                            {y.title}
                          </div>
                          <p className="mt-2 max-w-[252px] text-[12.5px] font-semibold leading-relaxed text-blue-100 [overflow-wrap:anywhere]">
                            {y.subtitle}
                          </p>
                        </div>
                        <button
                          onClick={() => goTab('Shop')}
                          className="mt-4 w-max rounded-full bg-white px-5 py-2.5 text-[13px] font-extrabold text-[var(--blue-dark)] shadow active:scale-95"
                        >
                          Shop Now →
                        </button>
                        <div className="mt-auto flex items-center gap-1.5 pt-4">
                          {banners.map((en, Gi) => (
                            <button
                              key={en.id}
                              aria-label={`Banner ${Gi + 1}`}
                              onClick={(j1) => {
                                (j1.stopPropagation(), setBannerIndex(Gi));
                              }}
                              className={`h-[5px] rounded-full transition-all ${Gi === bannerIndex % banners.length ? 'w-5 bg-white' : 'w-[5px] bg-white/50'}`}
                            />
                          ))}
                        </div>
                      </div>
                      <button
                        aria-label="Previous banner"
                        onClick={(en) => {
                          (en.stopPropagation(),
                            setBannerIndex((bannerIndex - 1 + banners.length) % banners.length));
                        }}
                        className="absolute right-[54px] top-3.5 grid h-9 w-9 place-items-center rounded-full bg-[#02163d]/55 text-white active:scale-90"
                      >
                        <ChevronLeftIcon className="h-5 w-5" />
                      </button>
                      <button
                        aria-label="Next banner"
                        onClick={(en) => {
                          (en.stopPropagation(), setBannerIndex((bannerIndex + 1) % banners.length));
                        }}
                        className="absolute right-3 top-3.5 grid h-9 w-9 place-items-center rounded-full bg-[#02163d]/55 text-white active:scale-90"
                      >
                        <ChevronRightIcon className="h-5 w-5" />
                      </button>
                    </section>
                  );
                })()}
              <div className="mt-5 flex items-center justify-between">
                <h2 className="text-[16px] font-extrabold text-[var(--navy)]">Shop by Brand</h2>
                <button
                  onClick={() => goTab('Shop')}
                  className="flex items-center text-[12px] font-bold text-[var(--blue)]"
                >
                  {'View All '}
                  <ChevronRightIcon className="h-4 w-4" />
                </button>
              </div>
              <div className="no-scrollbar -mx-4 mt-3 flex gap-2.5 overflow-x-auto px-4 pb-2">
                {brandTabs.map((y) => (
                  <button
                    key={y}
                    onClick={() => pickBrand(y)}
                    className={`relative flex h-[76px] w-[82px] shrink-0 flex-col items-center justify-center gap-1.5 rounded-2xl border bg-white px-1 shadow-[0_6px_18px_rgba(10,31,68,.06)] transition-all active:scale-95 ${brandTab === y ? 'border-2 border-[var(--blue)] bg-blue-50/60' : 'border-[var(--line)]'}`}
                  >
                    {y === 'All' && <StoreIcon className="h-6 w-6 text-[var(--blue)]" />}
                    {y === 'Samsung' && (
                      <span className="text-[12px] font-extrabold tracking-wider text-[#1428a0]">
                        SAMSUNG
                      </span>
                    )}
                    {y === 'Vivo' && (
                      <span className="text-[20px] font-extrabold italic leading-none text-[#415fff]">
                        vivo
                      </span>
                    )}
                    {y === 'Oppo' && (
                      <span className="text-[19px] font-extrabold lowercase leading-none text-[#046a38]">
                        oppo
                      </span>
                    )}
                    {y === 'Realme' && (
                      <span className="rounded bg-[#ffc915] px-1.5 py-0.5 text-[13px] font-extrabold lowercase leading-none text-black">
                        realme
                      </span>
                    )}
                    {y === 'Second Hand' && <RefreshCcwIcon className="h-6 w-6 text-[var(--navy)]" />}
                    {!HOME_BRANDS.includes(y) && (
                      <span className="max-w-full truncate text-[13px] font-extrabold text-[var(--navy)]">
                        {y}
                      </span>
                    )}
                    <span className="text-[10.5px] font-bold leading-tight text-[var(--navy)]">{y}</span>
                    {brandTab === y && (
                      <span className="absolute -bottom-[9px] h-[5px] w-[5px] rounded-full bg-[var(--blue)]" />
                    )}
                  </button>
                ))}
              </div>
              <div className="mt-5 flex items-end justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[9px] font-extrabold tracking-[.16em] text-[var(--blue)]">
                    {'INTERACTIVE DISPLAY RAIL '}
                    <span className="h-px w-10 bg-blue-200" />
                  </div>
                  <h1 className="mt-1 text-[23px] font-extrabold leading-none text-[var(--navy)]">
                    {'Pick Your '}
                    <span className="text-[var(--blue)]">Phone</span>
                  </h1>
                  <p className="mt-1.5 text-[11px] font-medium text-[var(--muted)]">
                    Tap a phone on the rail to view details
                  </p>
                </div>
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blue-50 text-[var(--blue)]">
                  <MousePointerClickIcon className="h-5 w-5" />
                </div>
              </div>
              <div className="relative mt-2">
                <button
                  aria-label="Previous phone"
                  onClick={() => stepPhone(-1)}
                  className="absolute -left-1 top-[42%] z-20 text-[var(--blue)] active:scale-90"
                >
                  <ChevronLeftIcon className="h-5 w-5" />
                </button>
                <button
                  aria-label="Next phone"
                  onClick={() => stepPhone(1)}
                  className="absolute -right-1 top-[42%] z-20 text-[var(--blue)] active:scale-90"
                >
                  <ChevronRightIcon className="h-5 w-5" />
                </button>
                <div
                  className={`no-scrollbar -mx-4 flex items-end gap-1 overflow-x-auto bg-white px-2 pb-1 pt-2 ${brandPhones.length <= 7 ? 'justify-center' : 'justify-start'}`}
                >
                  {brandPhones.length === 0 && (
                    <p className="py-8 text-center text-[12.5px] font-bold text-[var(--muted)]">
                      Is brand ke phones abhi nahi hain.
                    </p>
                  )}
                  {brandPhones.map((y) => {
                    let H = y.id === selected.id;
                    return (
                      <button
                        key={y.id}
                        onClick={() => selectPhone(y)}
                        aria-label={y.name}
                        className={`relative flex shrink-0 origin-bottom flex-col items-center transition-all duration-300 ${!matchesSearch(y) ? 'opacity-25 saturate-50' : ''} ${H ? 'z-10 -translate-y-2 scale-[1.08]' : 'hover:-translate-y-1'}`}
                      >
                        <ProductImage product={y} size="rail" />
                        <span
                          className={`mt-1 h-[7px] w-9 rounded-[50%] transition-all ${H ? 'bg-blue-400/70 shadow-[0_0_14px_5px_rgba(59,130,246,.55)] ring-2 ring-blue-300' : 'bg-slate-300/70'}`}
                        />
                      </button>
                    );
                  })}
                </div>
                <div
                  className="mx-[-16px] mt-[-4px] h-[14px]"
                  style={{
                    background:
                      'linear-gradient(180deg,#f8fafc 0%,#cbd5e1 30%,#94a3b8 55%,#e2e8f0 78%,#64748b 100%)',
                    boxShadow: '0 10px 16px rgba(10,31,68,.18)',
                  }}
                />
                <div className="mt-2.5 flex justify-center gap-1.5">
                  {brandPhones.map((y) => (
                    <button
                      key={y.id}
                      aria-label={`Select ${y.name}`}
                      onClick={() => selectPhone(y)}
                      className={`h-[5px] rounded-full transition-all ${y.id === selected.id ? 'w-4 bg-[var(--blue)]' : 'w-[5px] bg-slate-300'}`}
                    />
                  ))}
                </div>
              </div>
              <section
                key={selected.id}
                id="selected-phone"
                onClick={() => openProduct(selected)}
                className="pop relative mt-4 cursor-pointer overflow-hidden rounded-[22px] border border-blue-100 bg-white shadow-[0_14px_36px_rgba(11,92,255,.13)]"
              >
                <div className="pointer-events-none absolute -right-10 top-6 h-56 w-56 rounded-full border-[22px] border-blue-100/80" />
                <div className="pointer-events-none absolute -right-2 top-14 h-40 w-40 rounded-full bg-blue-100/60" />
                <div className="relative flex">
                  <div className="min-w-0 flex-1 p-4 pr-1">
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-1 rounded-full bg-[var(--blue)] px-2 py-[3px] text-[8px] font-extrabold tracking-wider text-white">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        {' SELECTED'}
                      </span>
                      <span className="text-[13px] font-extrabold italic text-[var(--blue)]">
                        {selected.brand}
                      </span>
                    </div>
                    <h2 className="mt-2 flex items-center gap-1.5 text-[21px] font-extrabold leading-tight text-[var(--navy)] [overflow-wrap:anywhere]">
                      {selected.name}{' '}
                      <BadgeCheckIcon className="h-[18px] w-[18px] shrink-0 fill-[var(--blue)] text-white" />
                    </h2>
                    <p className="mt-0.5 text-[10.5px] font-semibold text-[var(--muted)]">{selected.sub}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="text-[23px] font-extrabold leading-none text-[var(--navy)]">
                        {formatPrice(selected.price)}
                      </span>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-1.5">
                      {[
                        {
                          icon: CpuIcon,
                          v: selected.ram || '—',
                          l: 'RAM',
                        },
                        {
                          icon: HardDriveIcon,
                          v: selected.storage || '—',
                          l: 'Storage',
                        },
                        {
                          icon: BatteryFullIcon,
                          v: selected.battery || '—',
                          l: 'Battery',
                        },
                      ].map(({ icon: Icon, v: H, l: I }) => (
                        <div
                          key={I}
                          className="rounded-xl border border-[var(--line)] bg-white/90 px-1.5 py-2 text-center"
                        >
                          <Icon
                            className={`mx-auto h-4 w-4 ${I === 'Battery' ? 'text-[var(--green)]' : 'text-[var(--blue)]'}`}
                          />
                          <div className="mt-0.5 text-[9.5px] font-extrabold leading-none tracking-tight">
                            {H}
                          </div>
                          <div className="mt-0.5 text-[8.5px] font-semibold text-[var(--muted)]">{I}</div>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={(y) => {
                        (y.stopPropagation(), setEmiOpen((H) => !H));
                      }}
                      className="mt-2 flex w-full items-center gap-2 rounded-xl border border-green-100 bg-green-50/70 px-2.5 py-2 text-left active:scale-[.99]"
                    >
                      <ShieldCheckIcon className="h-5 w-5 shrink-0 text-[var(--green)]" />
                      <span className="min-w-0 flex-1">
                        <span className="block whitespace-nowrap text-[11.5px] font-extrabold leading-tight text-[var(--green)]">
                          EMI Available
                        </span>
                        <span className="block text-[10.5px] font-semibold leading-snug text-[var(--muted)]">
                          {'Starting '}
                          {formatPrice(Math.round(selected.price / 12))}/mo • No Cost EMI
                        </span>
                      </span>
                      <ChevronRightIcon
                        className={`h-4 w-4 shrink-0 text-[var(--muted)] transition-transform ${emiOpen ? 'rotate-90' : ''}`}
                      />
                    </button>
                    {emiOpen && (
                      <p className="mt-1.5 rounded-lg bg-white px-2.5 py-1.5 text-[10.5px] font-semibold text-[var(--muted)]">
                        {'12 mahine × '}
                        {formatPrice(Math.round(selected.price / 12))}
                        {' = '}
                        {formatPrice(Math.round(selected.price / 12) * 12)}
                        {' • No Cost EMI, dukaan par aakar plan banwa lo.'}
                      </p>
                    )}
                    <div className="mt-3 flex gap-2">
                      <button
                        onClick={(y) => {
                          (y.stopPropagation(), addToCart(selected));
                        }}
                        className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-3 text-[13px] font-extrabold text-white shadow-lg active:scale-[.98] ${justAdded ? 'bg-[var(--green)] shadow-green-600/30' : 'bg-[var(--blue)] shadow-blue-600/35'}`}
                      >
                        {justAdded ? (
                          <CheckIcon className="h-4 w-4" />
                        ) : (
                          <ShoppingCartIcon className="h-4 w-4" />
                        )}{' '}
                        {justAdded ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                      <button
                        aria-label="Add to wishlist"
                        onClick={(y) => {
                          (y.stopPropagation(), toggleWish(selected.id));
                        }}
                        className="grid w-12 shrink-0 place-items-center rounded-xl border border-[var(--line)] bg-white active:scale-95"
                      >
                        <HeartIcon
                          className={`h-5 w-5 ${wishlist.has(selected.id) ? 'fill-red-500 text-red-500' : 'text-[var(--navy)]'}`}
                        />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={(y) => {
                        (y.stopPropagation(), openProduct(selected));
                      }}
                      className="mt-2.5 block w-full py-1 text-center text-[11.5px] font-extrabold text-[var(--blue)] active:scale-[.98]"
                    >
                      👆 Poora page dekhne ke liye yahan click karo →
                    </button>
                  </div>
                  <div className="relative flex w-[124px] shrink-0 items-center justify-center py-3 pr-1">
                    <ProductImage product={selected} size="large" />
                  </div>
                </div>
                <div className="relative grid grid-cols-3 gap-1 border-t border-blue-50 bg-white/70 px-3 py-2.5">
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
                  ].map(({ icon: Icon, t: H, s: I }) => (
                    <div key={H} className="flex items-center justify-center gap-1.5">
                      <Icon className="h-[18px] w-[18px] shrink-0 text-[var(--navy)]" />
                      <span className="text-[9px] font-bold leading-tight text-[var(--navy)]">
                        {H}
                        <br />
                        <span className="font-semibold text-[var(--muted)]">{I}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </section>
              <section className="mt-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-[16px] font-extrabold text-[var(--navy)]">Saare Phones</h2>
                  <button
                    onClick={() => goTab('Shop')}
                    className="flex items-center text-[12px] font-bold text-[var(--blue)]"
                  >
                    {'View All '}
                    <ChevronRightIcon className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {phones.map((y) => (
                    <ProductCard
                      key={y.id}
                      p={y}
                      onOpen={() => openProduct(y)}
                      addToCart={addToCart}
                      wished={wishlist.has(y.id)}
                      toggleWish={() => toggleWish(y.id)}
                    />
                  ))}
                </div>
              </section>
            </>
          )}
          {shop && !openedProduct && tab === 'Shop' && (
            <>
              <h1 className="mt-4 text-[30px] font-extrabold text-[var(--navy)]">Shop</h1>
              <p className="mt-1 text-[13px] font-semibold text-[var(--muted)]">
                Sab kuch ek jagah — original, best price.
              </p>
              <div className="mt-4 flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-4 py-3 shadow-sm">
                <SearchIcon className="h-4 w-4 shrink-0 text-[var(--muted)]" />
                <input
                  value={shopSearch}
                  onChange={(y) => setShopSearch(y.target.value)}
                  placeholder="Search products..."
                  className="min-w-0 flex-1 bg-transparent text-[13px] font-medium text-black outline-none placeholder:text-[#98a2b3]"
                />
                {shopSearch && (
                  <button aria-label="Clear search" onClick={() => setShopSearch('')}>
                    <XIcon className="h-4 w-4 text-[var(--muted)]" />
                  </button>
                )}
              </div>
              <div className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1">
                {SHOP_CATEGORIES.map((y) => (
                  <button
                    key={y}
                    onClick={() => setShopCategory(y)}
                    className={`shrink-0 rounded-full px-4 py-2.5 text-[13px] font-extrabold active:scale-95 ${shopCategory === y ? 'bg-[var(--blue)] text-white shadow-md shadow-blue-600/30' : 'border border-[var(--line)] bg-white text-[var(--navy)]'}`}
                  >
                    {y}
                  </button>
                ))}
              </div>
              <div className="mt-2 text-[12px] font-bold text-[var(--muted)]">
                {shopProducts.length}
                {' products • '}
                {shopCategory}
              </div>
              {shopProducts.length === 0 && (
                <p className="py-14 text-center text-[13px] font-bold text-[var(--muted)]">
                  Is category me abhi kuch nahi mila.
                </p>
              )}
              <div className="mt-3 grid grid-cols-2 gap-3">
                {shopProducts.map((y) => (
                  <ProductCard
                    key={y.id}
                    p={y}
                    onOpen={() => openProduct(y)}
                    addToCart={addToCart}
                    wished={wishlist.has(y.id)}
                    toggleWish={() => toggleWish(y.id)}
                  />
                ))}
              </div>
            </>
          )}
          {shop && !openedProduct && tab === 'Cart' && (
            <CartSheet
              embedded
              kind="cart"
              cartList={cartList}
              favList={wishProducts}
              cartTotal={cartTotal}
              shopPhone={shop.settings.phone}
              shopName={shop.settings.shopName}
              close={() => goTab('Home')}
              openDetail={openProduct}
              addToCart={addToCart}
              toggleWish={toggleWish}
              setQty={setQty}
              goShop={() => goTab('Shop')}
            />
          )}
          {shop && !openedProduct && tab === 'Wishlist' && (
            <CartSheet
              embedded
              kind="fav"
              cartList={cartList}
              favList={wishProducts}
              cartTotal={cartTotal}
              shopPhone={shop.settings.phone}
              shopName={shop.settings.shopName}
              close={() => goTab('Home')}
              openDetail={openProduct}
              addToCart={addToCart}
              toggleWish={toggleWish}
              setQty={setQty}
              goShop={() => goTab('Shop')}
            />
          )}
          {shop && !openedProduct && tab === 'Repair' && (
            <RepairPage
              showToast={showToast}
              reload={reload}
              phone={shop.settings.phone}
              shopName={shop.settings.shopName}
              offers={shop.repairOffers}
            />
          )}
          {shop && !openedProduct && tab === 'Profile' && (
            <ProfilePage
              state={shop}
              showToast={showToast}
              reload={reload}
              dashboardOpen={dashboardOpen}
              onDashboardLogin={onDashboardLogin}
              closeDashboard={() => setDashboardOpen(false)}
              reopenDashboard={() => setDashboardOpen(true)}
              openBell={openBell}
              pending={pendingReviews}
              setPending={setPendingReviews}
            />
          )}
        </main>
        {shop && notificationsOpen && (
          <NotificationsDialog
            isOwner={isOwner}
            repairs={repairs}
            setRepairs={setRepairs}
            showToast={showToast}
            reload={reload}
            shopName={shop.settings.shopName}
            close={() => setNotificationsOpen(false)}
            onLoggedIn={reload}
          />
        )}
        {shop && sheet && (
          <CartSheet
            kind={sheet}
            cartList={cartList}
            favList={wishProducts}
            cartTotal={cartTotal}
            shopPhone={shop.settings.phone}
            shopName={shop.settings.shopName}
            close={() => setSheet(null)}
            openDetail={openProduct}
            addToCart={addToCart}
            toggleWish={toggleWish}
            setQty={setQty}
            goShop={() => goTab('Shop')}
          />
        )}
        {chatOpen && shop && <ChatWindow state={shop} close={() => setChatOpen(false)} goTab={goTab} />}
        <button
          type="button"
          aria-label="Chat"
          onClick={() => setChatOpen((y) => !y)}
          className="fixed bottom-[92px] right-[max(.75rem,calc(50vw-204px))] z-40 flex h-[62px] w-[62px] flex-col items-center justify-center rounded-full text-white shadow-2xl shadow-violet-600/40 ring-4 ring-white/70 active:scale-95"
          style={{
            background: 'linear-gradient(140deg,#7c3aed,#2563eb)',
          }}
        >
          <span className="absolute right-1 top-1 h-3.5 w-3.5 rounded-full bg-green-400 ring-2 ring-white" />
          {chatOpen ? <XIcon className="h-6 w-6" /> : <BotIcon className="h-6 w-6" />}
          <span className="text-[11px] font-extrabold">Chat</span>
        </button>
        {toast && (
          <div className="toast-in pointer-events-none fixed bottom-40 left-1/2 z-[60] w-max max-w-[92vw] -translate-x-1/2 rounded-full bg-[var(--navy)] px-4 py-2.5 text-center text-[12.5px] font-bold text-white shadow-2xl">
            {toast}
          </div>
        )}
        <nav className="fixed bottom-0 left-1/2 z-40 w-full max-w-[430px] -translate-x-1/2 border-t border-[var(--line)] bg-white/95 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 backdrop-blur">
          <div className="grid grid-cols-6">
            {[
              ['Home', '🏠', 0],
              ['Shop', '🛍️', 0],
              ['Repair', '🔧', 0],
              ['Cart', '🛒', cartCount],
              ['Wishlist', '❤️', wishlist.size],
              ['Profile', '👤', 0],
            ].map(([y, H, I]) => (
              <button
                key={y}
                type="button"
                onClick={() => {
                  (setMenuOpen(false), goTab(y));
                }}
                className={`relative flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-2xl px-0.5 py-1.5 text-[10.5px] font-bold ${tab === y ? 'bg-rose-50 text-red-600' : 'text-[#8a7f7f]'}`}
              >
                <span className="relative text-[21px] leading-none">
                  {H}
                  {I > 0 && (
                    <span
                      key={I}
                      className="pop absolute -right-3 -top-1.5 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-red-600 px-0.5 text-[10px] font-extrabold text-white"
                    >
                      {I}
                    </span>
                  )}
                </span>
                {y}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
}
