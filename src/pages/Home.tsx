import { useEffect, useState } from 'react';
import type { PageRoute } from '../types/routes';
import coffeeDeskImg from '../assets/images/gallery_coffee_desk_1797323544408.jpg';

interface HomeProps {
  onNavigate: (page: PageRoute) => void;
}

const TYPING_PHRASES = [
  'প্রযুক্তি প্রেমী',
  'Creative Web Maker',
  'Digital Gift Crafter',
  'Learner & Explorer',
];

export default function Home({ onNavigate }: HomeProps) {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = TYPING_PHRASES[phraseIndex];
    const delay = isDeleting
      ? 45
      : charIndex === currentPhrase.length
        ? 1600
        : 85;

    const timer = window.setTimeout(() => {
      if (!isDeleting && charIndex < currentPhrase.length) {
        setCharIndex((c) => c + 1);
      } else if (!isDeleting && charIndex === currentPhrase.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIndex > 0) {
        setCharIndex((c) => c - 1);
      } else {
        setIsDeleting(false);
        setPhraseIndex((p) => (p + 1) % TYPING_PHRASES.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charIndex, isDeleting, phraseIndex]);

  const typedText = TYPING_PHRASES[phraseIndex].slice(0, charIndex);

  const navItems: { label: string; route: PageRoute }[] = [
    { label: 'Home', route: 'home' },
    { label: 'My Projects', route: 'projects' },
    { label: 'Gallery', route: 'gallery' },
    { label: 'Contact', route: 'contact' },
  ];

  const quickCards: {
    route: PageRoute;
    icon: string;
    title: string;
    subtitle: string;
    accent: string;
    badge: string;
  }[] = [
    {
      route: 'projects',
      icon: 'fa-solid fa-gift',
      title: 'My Projects',
      subtitle: 'ডিজিটাল গিফট ও বিয়ের নিমন্ত্রণপত্র মেকার — মাত্র ৳৯৯।',
      accent: 'from-purple-600 to-pink-500',
      badge: '8 Occasions',
    },
    {
      route: 'gallery',
      icon: 'fa-solid fa-camera-retro',
      title: 'Gallery',
      subtitle: 'ফটোগ্রাফি, মুহূর্ত ও ভিজ্যুয়াল গল্পের সংগ্রহ।',
      accent: 'from-emerald-500 to-teal-600',
      badge: '6 Moments',
    },
    {
      route: 'contact',
      icon: 'fa-solid fa-paper-plane',
      title: 'Contact',
      subtitle: 'যেকোনো অর্ডার, প্রশ্ন বা যোগাযোগের জন্য সরাসরি মেসেজ করুন।',
      accent: 'from-amber-500 to-orange-600',
      badge: 'WhatsApp & Email',
    },
  ];

  return (
    <div
      className={`min-h-screen relative overflow-x-hidden transition-colors duration-300 ${
        darkMode ? 'bg-[#0b0f19] text-slate-100' : 'bg-slate-50 text-slate-800'
      }`}
      style={{ fontFamily: "'Hind Siliguri', 'Inter', sans-serif" }}
    >
      {/* Floating Background Blobs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div
          className={`animate-blob absolute -top-24 -left-24 w-80 h-80 rounded-full blur-3xl opacity-35 ${
            darkMode ? 'bg-indigo-700' : 'bg-indigo-300'
          }`}
        />
        <div
          className={`animate-blob animation-delay-2000 absolute top-1/3 -right-24 w-96 h-96 rounded-full blur-3xl opacity-30 ${
            darkMode ? 'bg-purple-700' : 'bg-purple-300'
          }`}
        />
        <div
          className={`animate-blob animation-delay-4000 absolute -bottom-24 left-1/3 w-80 h-80 rounded-full blur-3xl opacity-25 ${
            darkMode ? 'bg-teal-700' : 'bg-sky-200'
          }`}
        />
      </div>

      {/* Sticky Glass Navbar */}
      <header
        className={`sticky top-0 z-30 backdrop-blur-md border-b transition-colors ${
          darkMode
            ? 'bg-[#0b0f19]/85 border-slate-800'
            : 'bg-white/80 border-slate-200/80'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 font-extrabold tracking-tight text-base sm:text-lg cursor-pointer"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white text-sm font-black shadow-md">
              W.Z
            </span>
            <span>WAKILUZZAMAN</span>
          </button>

          <nav className="hidden md:flex items-center gap-2">
            {navItems.map((item) => {
              const isActive = item.route === 'home';
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition cursor-pointer ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : darkMode
                        ? 'text-slate-300 hover:bg-slate-800 hover:text-white'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label="Toggle theme"
              className={`w-9 h-9 rounded-xl border flex items-center justify-center transition cursor-pointer ${
                darkMode
                  ? 'border-slate-700 bg-slate-800 text-amber-300 hover:bg-slate-700'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              <i className={darkMode ? 'fa-solid fa-sun' : 'fa-solid fa-moon'} />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Menu"
              className={`md:hidden w-9 h-9 rounded-xl border flex items-center justify-center transition cursor-pointer ${
                darkMode
                  ? 'border-slate-700 bg-slate-800 text-slate-200'
                  : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              <i className={mobileMenuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'} />
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            className={`md:hidden px-4 pb-4 pt-2 border-t flex flex-col gap-1.5 ${
              darkMode ? 'border-slate-800 bg-[#0b0f19]' : 'border-slate-200 bg-white'
            }`}
          >
            {navItems.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate(item.route);
                }}
                className={`text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer ${
                  item.route === 'home'
                    ? 'bg-indigo-600 text-white'
                    : darkMode
                      ? 'text-slate-300 hover:bg-slate-800'
                      : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold border ${
                darkMode
                  ? 'bg-indigo-950/70 border-indigo-700/50 text-indigo-300'
                  : 'bg-indigo-50 border-indigo-200 text-indigo-700'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>MD. WAKILUZZAMAN · PERSONAL SPACE</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15]">
              স্বাগতম! আমি{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
                ওয়াকিলুজ্জামান
              </span>
            </h1>

            <div className="text-xl sm:text-2xl font-bold flex items-center gap-2 min-h-[2.2rem]">
              <span className={darkMode ? 'text-slate-400' : 'text-slate-500'}>একজন</span>
              <span className="text-indigo-500">
                {typedText}
                <span className="typing-cursor" />
              </span>
            </div>

            <p
              className={`text-base sm:text-lg max-w-xl leading-relaxed ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              কোড, ডিজাইন এবং ছোট ছোট ডিজিটাল চমকের মাধ্যমে অনুভূতিকে সুন্দর রূপ দেওয়ার চেষ্টা করি।
              আমার প্রজেক্ট, ফটোগ্রাফি গ্যালারি আর যোগাযোগের ঠিকানা—সবই পাবেন এখানে।
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-indigo-500/25 transition cursor-pointer flex items-center gap-2"
              >
                <span>🎁</span>
                <span>My Projects দেখুন</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className={`px-6 py-3.5 rounded-2xl font-bold text-sm sm:text-base border transition cursor-pointer ${
                  darkMode
                    ? 'border-slate-700 bg-slate-800/80 text-slate-100 hover:bg-slate-800'
                    : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
                }`}
              >
                Gallery ↗
              </button>
            </div>
          </div>

          {/* Right Animated Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative animate-float-hero w-full max-w-[360px]">
              <div className="absolute -inset-2 rounded-[32px] bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 opacity-30 blur-xl" />
              <div
                className={`relative rounded-[28px] p-4 border shadow-2xl ${
                  darkMode
                    ? 'bg-slate-900/95 border-slate-700/80'
                    : 'bg-white border-slate-200/90'
                }`}
              >
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4">
                  <img
                    src={coffeeDeskImg}
                    alt="Workspace desk"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                    <div>
                      <div className="text-xs uppercase tracking-widest text-indigo-200 font-bold">
                        W.Z Studio
                      </div>
                      <div className="font-bold text-sm">Code · Crafts · Surprises</div>
                    </div>
                    <span className="animate-spin-slow inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-amber-300 text-sm">
                      ✦
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center">
                  <div
                    className={`rounded-xl py-2.5 px-2 ${
                      darkMode ? 'bg-slate-800/90' : 'bg-slate-50'
                    }`}
                  >
                    <div className="text-lg font-extrabold text-indigo-500">8+</div>
                    <div className="text-[11px] font-semibold opacity-75">Gift Makers</div>
                  </div>
                  <div
                    className={`rounded-xl py-2.5 px-2 ${
                      darkMode ? 'bg-slate-800/90' : 'bg-slate-50'
                    }`}
                  >
                    <div className="text-lg font-extrabold text-purple-500">৳99</div>
                    <div className="text-[11px] font-semibold opacity-75">Launch Offer</div>
                  </div>
                  <div
                    className={`rounded-xl py-2.5 px-2 ${
                      darkMode ? 'bg-slate-800/90' : 'bg-slate-50'
                    }`}
                  >
                    <div className="text-lg font-extrabold text-emerald-500">90d</div>
                    <div className="text-[11px] font-semibold opacity-75">Live Links</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Explore Pages Grid */}
        <section className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-500 mb-1">
                Explore Sections
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold">কোথায় যেতে চান?</h2>
            </div>
            <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              পছন্দের সেকশনে ক্লিক করে ঘুরে আসুন
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {quickCards.map((card) => (
              <button
                key={card.route}
                type="button"
                onClick={() => onNavigate(card.route)}
                className={`nav-card text-left rounded-2xl p-5 border shadow-sm cursor-pointer flex flex-col justify-between ${
                  darkMode
                    ? 'bg-slate-900/80 border-slate-800 hover:border-indigo-500/60 hover:shadow-indigo-950/40'
                    : 'bg-white border-slate-200/80 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-100/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${card.accent} text-white flex items-center justify-center text-lg shadow-md`}
                    >
                      <i className={card.icon} />
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                        darkMode
                          ? 'bg-slate-800 text-slate-300'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold mb-1.5">{card.title}</h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      darkMode ? 'text-slate-400' : 'text-slate-600'
                    }`}
                  >
                    {card.subtitle}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-200/20 flex items-center justify-between text-xs font-bold text-indigo-500">
                  <span>Open {card.title}</span>
                  <span>→</span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className={`relative z-10 border-t py-6 text-center text-xs ${
          darkMode
            ? 'border-slate-800 text-slate-400'
            : 'border-slate-200 text-slate-500'
        }`}
      >
        © {new Date().getFullYear()} MD. WAKILUZZAMAN • Crafted with care
      </footer>
    </div>
  );
}
