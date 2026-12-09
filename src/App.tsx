import { useMemo, useState } from 'react';
import {
  ArrowDown,
  Check,
  Copy,
  Expand,
  ExternalLink,
  Mail,
  Phone,
} from 'lucide-react';
import {
  APP_CAPABILITIES,
  APP_SCREENS,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  PACKAGE_ID,
  PLAY_STORE_URL,
  ScreenCategory,
} from './data/screens';
import { PlayStoreButton } from './components/PlayStoreButton';
import { PhoneFrame } from './components/PhoneFrame';
import { LightboxModal } from './components/LightboxModal';

type FilterMode = 'all' | ScreenCategory;

export default function App() {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [copiedKey, setCopiedKey] = useState<'link' | 'email' | 'phone' | null>(
    null
  );

  const customerCount = useMemo(
    () => APP_SCREENS.filter((s) => s.category === 'customer').length,
    []
  );
  const sellerCount = useMemo(
    () => APP_SCREENS.filter((s) => s.category === 'seller').length,
    []
  );

  const visibleScreens = useMemo(() => {
    if (filter === 'all') return APP_SCREENS;
    return APP_SCREENS.filter((screen) => screen.category === filter);
  }, [filter]);

  const openLightboxById = (screenId: string) => {
    const index = APP_SCREENS.findIndex((screen) => screen.id === screenId);
    if (index !== -1) {
      setLightboxIndex(index);
    }
  };

  const handleCopy = async (
    value: string,
    key: 'link' | 'email' | 'phone'
  ) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2200);
    } catch {
      setCopiedKey(null);
    }
  };

  // Three flagship screens featured in the hero preview
  const heroPrimaryScreen = APP_SCREENS[0]; // Nearby Stores & Items
  const heroLeftScreen = APP_SCREENS[2]; // Restaurants & Popular Dishes
  const heroRightScreen = APP_SCREENS[7]; // M-Shop Seller Dashboard

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#121A15]">
      {/* Top Bar — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 h-16 border-b border-[#E5ECE7] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1240px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-xl font-extrabold tracking-tight text-[#121A15] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#167A3A]"
          >
            MShop
          </a>

          {/* Zone 2: 4 concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52635A]"
          >
            <a
              href="#overview"
              className="hover:text-[#121A15] hover:underline underline-offset-4 decoration-[#167A3A] transition-colors whitespace-nowrap shrink-0"
            >
              Overview
            </a>
            <a
              href="#screens"
              className="hover:text-[#121A15] hover:underline underline-offset-4 decoration-[#167A3A] transition-colors whitespace-nowrap shrink-0"
            >
              App Screens
            </a>
            <a
              href="#seller"
              className="hover:text-[#121A15] hover:underline underline-offset-4 decoration-[#167A3A] transition-colors whitespace-nowrap shrink-0"
            >
              Seller Hub
            </a>
            <a
              href="#download"
              className="hover:text-[#121A15] hover:underline underline-offset-4 decoration-[#167A3A] transition-colors whitespace-nowrap shrink-0"
            >
              Download
            </a>
            <a
              href="#contact"
              className="hover:text-[#121A15] hover:underline underline-offset-4 decoration-[#167A3A] transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <PlayStoreButton variant="compact" label="Get on Google Play" />
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-[#E5ECE7] bg-[#F7FAF8]">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
              {/* Hero Copy */}
              <div className="lg:col-span-6 space-y-6">
                <p className="text-xs sm:text-[13px] font-medium text-[#167A3A] tracking-tight">
                  <span>MShop (M-Shop) for Android</span>
                  <span aria-hidden="true" className="mx-2 text-[#9EB5A6]">
                    ·
                  </span>
                  <span>Live on Google Play</span>
                  <span aria-hidden="true" className="mx-2 text-[#9EB5A6]">
                    ·
                  </span>
                  <span className="font-mono text-[#52635A]">{PACKAGE_ID}</span>
                </p>

                <h1
                  style={{ textWrap: 'balance' }}
                  className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#121A15] max-w-xl"
                >
                  Local shopping and store management in one Android app.
                </h1>

                <p className="text-base sm:text-[17px] leading-[1.65] text-[#52635A] max-w-[56ch]">
                  MShop connects customers with nearby grocery stores, kirana shops, and restaurants with Cash on Delivery and order tracking—while giving merchants the built-in M-Shop Seller Dashboard to manage orders, products, and shop settings.
                </p>

                {/* Bilingual Shop Owner Registration & Delivery Range Highlight */}
                <div className="rounded-xl border border-[#D4E2D9] bg-white p-4 sm:p-5 space-y-3 max-w-xl">
                  <p className="text-xs font-semibold text-[#167A3A]">
                    For Shop Owners · दुकान मालिकों के लिए
                  </p>
                  <p className="text-sm leading-relaxed text-[#121A15]">
                    Shop owners can register their shop on MShop and set their delivery location range. Once registered, your shop automatically becomes visible to nearby customers across the entire area you deliver to.
                  </p>
                  <p
                    lang="hi"
                    className="pt-3 border-t border-[#E8F0EB] text-sm leading-relaxed text-[#2C3A32]"
                  >
                    कोई भी शॉप ओनर MShop ऐप पर अपनी शॉप रजिस्टर कर सकता है और अपनी डिलीवरी लोकेशन की रेंज सेट कर सकता है। रजिस्ट्रेशन के बाद आपकी शॉप उसके आसपास के उस पूरे एरिया में ग्राहकों को दिखने लगेगी जहाँ-जहाँ तक आपकी डिलीवरी रेंज होगी।
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <PlayStoreButton
                    variant="primary"
                    sublabel="Get it on"
                    label="Google Play"
                  />
                  <a
                    href="#screens"
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl border border-[#D4E2D9] bg-white text-sm font-semibold text-[#121A15] hover:border-[#167A3A] hover:text-[#167A3A] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#167A3A] whitespace-nowrap shrink-0"
                  >
                    <span>Browse all 10 app screens</span>
                    <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>

                {/* Factual App Metadata Row — Unboxed */}
                <div className="pt-4 border-t border-[#E2EBE5] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-[13px] text-[#52635A]">
                  <span>
                    <strong className="font-semibold text-[#121A15] tabular-nums">
                      10
                    </strong>{' '}
                    real app screenshots below
                  </span>
                  <span aria-hidden="true" className="hidden sm:inline text-[#C2D2C7]">
                    ·
                  </span>
                  <span>Customer App &amp; Seller Dashboard included</span>
                  <span aria-hidden="true" className="hidden sm:inline text-[#C2D2C7]">
                    ·
                  </span>
                  <span>Free download on Android</span>
                </div>
              </div>

              {/* Hero Visual Showcase — 3 Real Interactive Phone Screens */}
              <div className="lg:col-span-6 flex items-center justify-center">
                <div className="relative w-full max-w-[540px] flex items-center justify-center py-4 sm:py-6">
                  {/* Left angled phone */}
                  <button
                    type="button"
                    onClick={() => openLightboxById(heroLeftScreen.id)}
                    aria-label={`Inspect ${heroLeftScreen.title} screenshot`}
                    className="hidden sm:block w-[170px] md:w-[190px] -mr-10 translate-y-6 -rotate-6 opacity-95 hover:opacity-100 hover:-translate-y-1 hover:z-30 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#167A3A] rounded-[28px] cursor-pointer"
                  >
                    <PhoneFrame
                      src={heroLeftScreen.src}
                      alt={heroLeftScreen.alt}
                      title={heroLeftScreen.title}
                      priority
                    />
                  </button>

                  {/* Center primary phone */}
                  <button
                    type="button"
                    onClick={() => openLightboxById(heroPrimaryScreen.id)}
                    aria-label={`Inspect ${heroPrimaryScreen.title} screenshot`}
                    className="relative z-20 w-[235px] sm:w-[225px] md:w-[245px] hover:-translate-y-1.5 transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#167A3A] rounded-[28px] cursor-pointer"
                  >
                    <PhoneFrame
                      src={heroPrimaryScreen.src}
                      alt={heroPrimaryScreen.alt}
                      title={heroPrimaryScreen.title}
                      priority
                    />
                  </button>

                  {/* Right angled phone */}
                  <button
                    type="button"
                    onClick={() => openLightboxById(heroRightScreen.id)}
                    aria-label={`Inspect ${heroRightScreen.title} screenshot`}
                    className="hidden sm:block w-[170px] md:w-[190px] -ml-10 translate-y-6 rotate-6 opacity-95 hover:opacity-100 hover:-translate-y-1 hover:z-30 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#167A3A] rounded-[28px] cursor-pointer"
                  >
                    <PhoneFrame
                      src={heroRightScreen.src}
                      alt={heroRightScreen.alt}
                      title={heroRightScreen.title}
                      priority
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Concise Overview Strip */}
        <section id="overview" className="border-b border-[#E5ECE7] bg-white">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
              {APP_CAPABILITIES.map((item) => (
                <div key={item.index} className="space-y-2.5">
                  <p className="text-xs font-semibold text-[#167A3A] tabular-nums">
                    {item.index}.
                  </p>
                  <h2 className="font-display text-base font-bold tracking-tight text-[#121A15]">
                    {item.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#52635A]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Complete App Interface Showcase — ALL 10 Attached Screenshots */}
        <section id="screens" className="bg-white py-16 sm:py-22">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            {/* Showcase Header + Filter Controls + Play Store Link */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E5ECE7]">
              <div className="space-y-2.5 max-w-2xl">
                <p className="text-xs font-semibold text-[#167A3A]">
                  Real Android Interface Gallery · {APP_SCREENS.length} Verified Screens
                </p>
                <h2
                  style={{ textWrap: 'balance' }}
                  className="font-display text-[clamp(1.75rem,3vw,2.35rem)] font-extrabold tracking-[-0.025em] text-[#121A15]"
                >
                  Every screen from the live MShop app.
                </h2>
                <p className="text-sm sm:text-[15px] text-[#52635A] leading-relaxed">
                  Click any phone frame to open the full-resolution zoom inspector and navigate across all 10 attached interfaces.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {/* Interactive Segmented Filter Control */}
                <div
                  role="tablist"
                  aria-label="Filter app screenshots by role"
                  className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F2F6F3] border border-[#E3ECE6]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={filter === 'all'}
                    onClick={() => setFilter('all')}
                    className={`min-h-[36px] px-3.5 py-1.5 text-xs sm:text-[13px] font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#167A3A] ${
                      filter === 'all'
                        ? 'bg-white text-[#121A15] shadow-xs'
                        : 'text-[#52635A] hover:text-[#121A15]'
                    }`}
                  >
                    All Screens ({APP_SCREENS.length})
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={filter === 'customer'}
                    onClick={() => setFilter('customer')}
                    className={`min-h-[36px] px-3.5 py-1.5 text-xs sm:text-[13px] font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#167A3A] ${
                      filter === 'customer'
                        ? 'bg-white text-[#121A15] shadow-xs'
                        : 'text-[#52635A] hover:text-[#121A15]'
                    }`}
                  >
                    Customer ({customerCount})
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={filter === 'seller'}
                    onClick={() => setFilter('seller')}
                    className={`min-h-[36px] px-3.5 py-1.5 text-xs sm:text-[13px] font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#167A3A] ${
                      filter === 'seller'
                        ? 'bg-white text-[#121A15] shadow-xs'
                        : 'text-[#52635A] hover:text-[#121A15]'
                    }`}
                  >
                    Seller ({sellerCount})
                  </button>
                </div>

                <PlayStoreButton variant="compact" label="Download on Google Play" />
              </div>
            </div>

            {/* Responsive Grid Displaying All Attached Screenshots */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-7 gap-y-12">
              {visibleScreens.map((screen, idx) => (
                <article key={screen.id} className="group flex flex-col">
                  <button
                    type="button"
                    onClick={() => openLightboxById(screen.id)}
                    aria-label={`Open full preview of screen ${screen.indexLabel}: ${screen.title}`}
                    className="relative w-full max-w-[270px] mx-auto text-left rounded-[28px] transition-transform duration-200 ease-out group-hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#167A3A] cursor-pointer"
                  >
                    <PhoneFrame
                      src={screen.src}
                      alt={screen.alt}
                      title={screen.title}
                      priority={idx < 4}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-4 right-4 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#121A15]/75 text-white opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-150"
                    >
                      <Expand className="w-4 h-4" />
                    </span>
                  </button>

                  {/* Clean Unboxed Caption Below Each Device */}
                  <div className="mt-5 max-w-[280px] mx-auto w-full space-y-1.5">
                    <p className="text-xs font-medium text-[#52635A] tabular-nums">
                      <span className="text-[#167A3A] font-semibold">
                        {screen.indexLabel}
                      </span>
                      <span aria-hidden="true" className="mx-1.5 text-[#C2D2C7]">
                        ·
                      </span>
                      <span>{screen.categoryLabel}</span>
                    </p>
                    <h3 className="font-display text-[15px] font-bold tracking-tight text-[#121A15]">
                      <button
                        type="button"
                        onClick={() => openLightboxById(screen.id)}
                        className="text-left hover:text-[#167A3A] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#167A3A]"
                      >
                        {screen.title}
                      </button>
                    </h3>
                    <p className="text-[13px] leading-relaxed text-[#52635A]">
                      {screen.caption}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Post-Gallery Play Store Callout */}
            <div className="mt-14 pt-8 border-t border-[#E5ECE7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-[#52635A]">
                Viewing{' '}
                <strong className="font-semibold text-[#121A15] tabular-nums">
                  {visibleScreens.length}
                </strong>{' '}
                of{' '}
                <strong className="font-semibold text-[#121A15] tabular-nums">
                  {APP_SCREENS.length}
                </strong>{' '}
                actual MShop Android app interfaces.
                {filter !== 'all' && (
                  <>
                    {' '}
                    <button
                      type="button"
                      onClick={() => setFilter('all')}
                      className="font-semibold text-[#167A3A] underline underline-offset-4 hover:text-[#126330] cursor-pointer"
                    >
                      Show all 10 screens
                    </button>
                  </>
                )}
              </p>

              <PlayStoreButton
                variant="outline"
                label="Open MShop on Google Play"
              />
            </div>
          </div>
        </section>

        {/* Built-in Seller Hub Highlight Band */}
        <section id="seller" className="border-t border-[#E5ECE7] bg-[#F7FAF8] py-16 sm:py-20">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs font-semibold text-[#167A3A]">
                  M-Shop Seller Dashboard · Included in the Android App
                </p>
                <h2
                  style={{ textWrap: 'balance' }}
                  className="font-display text-[clamp(1.65rem,2.8vw,2.2rem)] font-extrabold tracking-[-0.025em] text-[#121A15]"
                >
                  Built for local merchants as well as shoppers.
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#52635A] max-w-[54ch]">
                  Beyond customer discovery and checkout, MShop includes a dedicated M-Shop Dashboard for local store and restaurant owners to handle Pending and Completed orders, add products, configure shop details, hours, and location, review analytics, and lock sensitive settings with Lock Card protection.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <PlayStoreButton
                    variant="primary"
                    label="Get MShop on Google Play"
                  />
                  <button
                    type="button"
                    onClick={() => openLightboxById('seller-dashboard')}
                    className="inline-flex items-center justify-center min-h-[48px] px-5 py-3 rounded-xl border border-[#D4E2D9] bg-white text-sm font-semibold text-[#121A15] hover:border-[#167A3A] hover:text-[#167A3A] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#167A3A]"
                  >
                    Inspect Seller Dashboard
                  </button>
                </div>
              </div>

              {/* Clean Pair of Seller Screens */}
              <div className="lg:col-span-6 flex items-center justify-center gap-5 sm:gap-7">
                <button
                  type="button"
                  onClick={() => openLightboxById('seller-dashboard')}
                  aria-label="Inspect M-Shop Seller Dashboard screen"
                  className="w-[165px] sm:w-[205px] hover:-translate-y-1 transition-transform duration-200 rounded-[28px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#167A3A]"
                >
                  <PhoneFrame
                    src={APP_SCREENS[7].src}
                    alt={APP_SCREENS[7].alt}
                    title={APP_SCREENS[7].title}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => openLightboxById('product-management')}
                  aria-label="Inspect Seller Product Management screen"
                  className="w-[165px] sm:w-[205px] translate-y-4 hover:translate-y-2.5 transition-transform duration-200 rounded-[28px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#167A3A]"
                >
                  <PhoneFrame
                    src={APP_SCREENS[9].src}
                    alt={APP_SCREENS[9].alt}
                    title={APP_SCREENS[9].title}
                  />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Official Google Play Verification & Download Band */}
        <section id="download" className="border-t border-[#E5ECE7] bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-[#DCE7DF] bg-[#121A15] text-white p-8 sm:p-12 lg:p-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <p className="text-xs font-medium text-[#7CE59F] tracking-wide">
                    Official Android Release · Google Play Store
                  </p>
                  <h2
                    style={{ textWrap: 'balance' }}
                    className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold tracking-[-0.025em] leading-tight text-white"
                  >
                    Download MShop on Google Play.
                  </h2>
                  <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-[54ch]">
                    Install the official MShop (M-Shop) Android application directly from Google Play to start browsing nearby local stores or managing your shop.
                  </p>

                  {/* Transparent Package & URL Proof */}
                  <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/65">
                    <span>
                      Package ID:{' '}
                      <span className="font-mono text-white/90">{PACKAGE_ID}</span>
                    </span>
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                    <a
                      href={PLAY_STORE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[#7CE59F] hover:underline underline-offset-4 break-all"
                    >
                      <span>play.google.com/store/apps/details?id={PACKAGE_ID}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-center gap-3">
                  <PlayStoreButton
                    variant="primary"
                    sublabel="Download free on"
                    label="Google Play Store"
                    className="w-full sm:w-auto lg:w-64"
                  />
                  <button
                    type="button"
                    onClick={() => handleCopy(PLAY_STORE_URL, 'link')}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl border border-white/18 bg-white/6 text-xs sm:text-sm font-medium text-white/90 hover:bg-white/12 transition-colors w-full sm:w-auto lg:w-64 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7CE59F]"
                  >
                    {copiedKey === 'link' ? (
                      <>
                        <Check className="w-4 h-4 text-[#7CE59F] shrink-0" aria-hidden="true" />
                        <span>Play Store Link Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Copy Play Store Link</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Direct Contact Section */}
        <section id="contact" className="border-t border-[#E5ECE7] bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-5 space-y-2.5">
                <p className="text-xs font-semibold text-[#167A3A]">
                  Contact &amp; Support
                </p>
                <h2
                  style={{ textWrap: 'balance' }}
                  className="font-display text-[clamp(1.5rem,2.6vw,2rem)] font-extrabold tracking-[-0.025em] text-[#121A15]"
                >
                  Get in touch about MShop.
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#52635A] max-w-[44ch]">
                  Have a question about the MShop Android app, support, or onboarding your local store? Reach out directly via email or phone.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Email Contact */}
                <div className="rounded-xl border border-[#DCE7DF] bg-[#F7FAF8] p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-[#52635A]">Email</p>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="inline-flex items-center gap-2 font-display text-base font-bold text-[#121A15] hover:text-[#167A3A] transition-colors break-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#167A3A]"
                    >
                      <Mail className="w-4 h-4 text-[#167A3A] shrink-0" aria-hidden="true" />
                      <span>{CONTACT_EMAIL}</span>
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="inline-flex items-center justify-center min-h-[40px] px-3.5 py-2 rounded-lg bg-[#167A3A] text-white text-xs font-semibold hover:bg-[#126330] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#167A3A]"
                    >
                      Send Email
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(CONTACT_EMAIL, 'email')}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg border border-[#D4E2D9] bg-white text-xs font-semibold text-[#121A15] hover:border-[#167A3A] hover:text-[#167A3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#167A3A]"
                    >
                      {copiedKey === 'email' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#167A3A]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Phone Contact */}
                <div className="rounded-xl border border-[#DCE7DF] bg-[#F7FAF8] p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-[#52635A]">Phone</p>
                    <a
                      href={`tel:${CONTACT_PHONE}`}
                      className="inline-flex items-center gap-2 font-display text-base font-bold text-[#121A15] hover:text-[#167A3A] transition-colors tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#167A3A]"
                    >
                      <Phone className="w-4 h-4 text-[#167A3A] shrink-0" aria-hidden="true" />
                      <span>{CONTACT_PHONE}</span>
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:${CONTACT_PHONE}`}
                      className="inline-flex items-center justify-center min-h-[40px] px-3.5 py-2 rounded-lg bg-[#167A3A] text-white text-xs font-semibold hover:bg-[#126330] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#167A3A]"
                    >
                      Call Now
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(CONTACT_PHONE, 'phone')}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg border border-[#D4E2D9] bg-white text-xs font-semibold text-[#121A15] hover:border-[#167A3A] hover:text-[#167A3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#167A3A]"
                    >
                      {copiedKey === 'phone' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#167A3A]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#E5ECE7] bg-[#F7FAF8]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <a
                href="#top"
                className="font-display text-lg font-extrabold tracking-tight text-[#121A15]"
              >
                MShop
              </a>
              <p className="text-xs text-[#52635A]">
                MShop (M-Shop) Android Application · Package{' '}
                <span className="font-mono">{PACKAGE_ID}</span>
              </p>
              <p className="text-xs text-[#52635A] flex flex-wrap items-center gap-x-2 gap-y-1">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="hover:text-[#167A3A] transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
                <span aria-hidden="true" className="text-[#C2D2C7]">
                  ·
                </span>
                <a
                  href={`tel:${CONTACT_PHONE}`}
                  className="hover:text-[#167A3A] transition-colors tabular-nums"
                >
                  {CONTACT_PHONE}
                </a>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm text-[#52635A]">
              <a
                href="#overview"
                className="hover:text-[#121A15] transition-colors whitespace-nowrap"
              >
                Overview
              </a>
              <a
                href="#screens"
                className="hover:text-[#121A15] transition-colors whitespace-nowrap"
              >
                App Screens
              </a>
              <a
                href="#seller"
                className="hover:text-[#121A15] transition-colors whitespace-nowrap"
              >
                Seller Hub
              </a>
              <a
                href="#contact"
                className="hover:text-[#121A15] transition-colors whitespace-nowrap"
              >
                Contact
              </a>
              <PlayStoreButton variant="compact" label="Get it on Play Store" />
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Lightbox Modal */}
      <LightboxModal
        screens={APP_SCREENS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(index) => setLightboxIndex(index)}
      />
    </div>
  );
}
