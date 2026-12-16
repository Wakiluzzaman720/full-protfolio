import { useState } from 'react';
import type { PageRoute } from '../types/routes';

interface ContactProps {
  onNavigate: (page: PageRoute) => void;
}

export default function Contact({ onNavigate }: ContactProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const navItems: { label: string; route: PageRoute }[] = [
    { label: 'Home', route: 'home' },
    { label: 'My Projects', route: 'projects' },
    { label: 'Gallery', route: 'gallery' },
    { label: 'Contact', route: 'contact' },
  ];

  const socialLinks = [
    {
      id: 'facebook-link',
      label: 'Facebook',
      href: 'https://facebook.com/yourusername',
      svg: (
        <svg viewBox="0 0 24 24" className="w-[21px] h-[21px] fill-current">
          <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.23.19 2.23.19v2.46h-1.26c-1.24 0-1.62.77-1.62 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12Z" />
        </svg>
      ),
    },
    {
      id: 'instagram-link',
      label: 'Instagram',
      href: 'https://instagram.com/yourusername',
      svg: (
        <svg viewBox="0 0 24 24" className="w-[21px] h-[21px] fill-current">
          <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.5-2.75a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />
        </svg>
      ),
    },
    {
      id: 'whatsapp-link',
      label: 'WhatsApp',
      href: 'https://wa.me/8801799615706?s=t',
      svg: (
        <svg viewBox="0 0 16 16" className="w-[21px] h-[21px] fill-current">
          <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" />
        </svg>
      ),
    },
    {
      id: 'messenger-link',
      label: 'Messenger',
      href: 'https://m.me/yourusername',
      svg: (
        <svg viewBox="0 0 24 24" className="w-[21px] h-[21px] fill-current">
          <path d="M12 0C5.24 0 0 4.952 0 11.64c0 3.499 1.434 6.521 3.769 8.61a.96.96 0 0 1 .323.683l.065 2.135a.96.96 0 0 0 1.347.85l2.381-1.053a.96.96 0 0 1 .641-.046A13 13 0 0 0 12 23.28c6.76 0 12-4.952 12-11.64S18.76 0 12 0m6.806 7.44c.522-.03.971.567.63 1.094l-4.178 6.457a.707.707 0 0 1-.977.208l-3.87-2.504a.44.44 0 0 0-.49.007l-4.363 3.01c-.637.438-1.415-.317-.995-.966l4.179-6.457a.706.706 0 0 1 .977-.21l3.87 2.505c.15.097.344.094.491-.007l4.362-3.008a.7.7 0 0 1 .364-.13" />
        </svg>
      ),
    },
    {
      id: 'threads-link',
      label: 'Threads',
      href: 'https://www.threads.com/@yourusername',
      svg: (
        <svg viewBox="0 0 24 24" className="w-[21px] h-[21px] fill-current">
          <path d="M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586c-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543c1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735c.798.361 1.348 1.204 1.348 2.47c0 3.387-3.907 5.232-7.22 5.232c-4.885 0-8.077-3.207-8.077-8.424c0-6.392 4.223-10.487 9.9-10.487c3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0C6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066c4.878 0 9.809-2.846 9.809-7.716c0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453c0-1.483 1.822-1.934 3.606-1.934c.678 0 1.34.045 1.927.173c-.422 1.927-1.671 3.215-3.508 3.214Z" />
        </svg>
      ),
    },
    {
      id: 'x-link',
      label: 'X',
      href: 'https://x.com/yourusername',
      svg: (
        <svg viewBox="0 0 24 24" className="w-[21px] h-[21px] fill-current">
          <path d="M14.234 10.162L22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299l-.929-1.329L3.076 1.56h3.182l5.965 8.532l.929 1.329l7.754 11.09h-3.182z" />
        </svg>
      ),
    },
    {
      id: 'telegram-link',
      label: 'Telegram',
      href: 'https://t.me/yourusername',
      svg: (
        <svg viewBox="0 0 24 24" className="w-[21px] h-[21px] fill-current">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
        </svg>
      ),
    },
  ];

  return (
    <div
      className="min-h-screen bg-[#14131a] text-white flex flex-col antialiased"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Top Site Navigation */}
      <header className="sticky top-0 z-30 bg-[#14131a]/90 backdrop-blur-md border-b border-[#2c2b36]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 font-extrabold tracking-tight text-white text-sm sm:text-base cursor-pointer"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#6366f1] text-white text-xs font-black">
              W.Z
            </span>
            <span>WAKILUZZAMAN</span>
          </button>

          <nav className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {navItems.map((item) => {
              const active = item.route === 'contact';
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-[#6366f1] text-white shadow-sm'
                      : 'text-[#a7a6b3] hover:bg-[#1f1e27] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Link-in-Bio Centered Contact Card */}
      <main className="flex-1 flex items-center justify-center px-5 py-8">
        <div className="w-[min(100%,390px)] text-center">
          {/* Avatar */}
          <div
            className="w-[84px] h-[84px] mx-auto mb-[18px] rounded-full border-[3px] border-[#6366f1] bg-[#24232e] grid place-items-center text-[#88879a] overflow-hidden"
            style={{ boxShadow: '0 0 0 6px rgba(99, 102, 241, 0.09)' }}
            role="img"
            aria-label="WAKILUZZAMAN profile photo"
          >
            {!imgFailed ? (
              <img
                src="https://drive.google.com/thumbnail?id=1gFa8r5rziVqyCkNSiaDO9NZifXx6Zgz9&sz=w400"
                alt="WAKIL profile photo"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover object-[50%_40%] block"
              />
            ) : (
              <svg
                viewBox="0 0 24 24"
                className="w-[42px] h-[42px] fill-none stroke-current"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            )}
          </div>

          <h1 className="m-0 text-[clamp(27px,6vw,34px)] leading-[1.15] tracking-[-0.045em] font-extrabold text-white">
            WAKILUZZAMAN
          </h1>
          <p className="mt-[9px] mb-[27px] text-[#a7a6b3] text-[14px] leading-[1.4]">
            Find me online
          </p>

          <nav className="grid gap-[10px]" aria-label="Social links">
            {socialLinks.map((link) => (
              <a
                key={link.id}
                id={link.id}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[54px] w-full flex items-center justify-center relative border border-[#2c2b36] rounded-[12px] bg-[#1f1e27] text-white no-underline text-[15px] font-semibold transition-all duration-150 hover:bg-[#292834] hover:border-[#6366f1] hover:-translate-y-[2px] active:translate-y-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-[19px] w-[21px] h-[21px] grid place-items-center text-[#6366f1]"
                >
                  {link.svg}
                </span>
                {link.label}
              </a>
            ))}
          </nav>

          <footer className="mt-[27px] text-[#858493] text-[12px] leading-[1.4]">
            © 2026 wakil
          </footer>
        </div>
      </main>
    </div>
  );
}
