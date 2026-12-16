import React, { useEffect, useRef, useState } from 'react';
import type { PageRoute } from '../../types/routes';
import { unlockOccasionAudio, useOccasionMusic } from '../../utils/occasionMusic';
import { copyFullOrderText, triggerWhatsAppSend } from '../../utils/whatsappOrder';

interface WeddingRickshawProps {
  onNavigate: (page: PageRoute) => void;
}

interface WeddingData {
  groomName: string;
  brideName: string;
  groomParents: string;
  brideParents: string;
  hostFamilies: string;
  holudDate: string;
  holudTime: string;
  holudVenue: string;
  holudMap: string;
  weddingIsoDate: string;
  biyeDate: string;
  biyeTime: string;
  biyeVenue: string;
  biyeMap: string;
  boubhatDate: string;
  boubhatTime: string;
  boubhatVenue: string;
  boubhatMap: string;
  mainVenueName: string;
  mainVenueAddress: string;
  mainVenueMap: string;
  customNote: string;
}

const DEFAULT_WEDDING_DATA: WeddingData = {
  groomName: 'আরিয়ান',
  brideName: 'মেহরিন',
  groomParents: 'জনাব ইকবাল আহমেদ ও মিসেস সালমা ইকবালের জ্যেষ্ঠ পুত্র',
  brideParents: 'জনাব মাহবুব আলম ও মিসেস ফ্লোরা আলমের কনিষ্ঠ কন্যা',
  hostFamilies: 'ইকবাল ও ফ্লোরা পরিবার',
  holudDate: 'বৃহস্পতিবার • ২৮ জানুয়ারি ২০২৭',
  holudTime: 'বিকেল ৪টা থেকে',
  holudVenue: 'গুলশান কমিউনিটি কনভেনশন সেন্টার, ঢাকা',
  holudMap: 'https://maps.google.com/?q=Gulshan+Dhaka',
  weddingIsoDate: '2027-01-29',
  biyeDate: 'শুক্রবার • ২৯ জানুয়ারি ২০২৭',
  biyeTime: 'সন্ধ্যা ৭টা থেকে',
  biyeVenue: 'দ্য অলিভস, গুলশান, ঢাকা ১২১২',
  biyeMap: 'https://maps.google.com/?q=Gulshan+Dhaka+1212',
  boubhatDate: 'রবিবার • ৩১ জানুয়ারি ২০২৭',
  boubhatTime: 'দুপুর ১টা থেকে বিকেল ৪টা',
  boubhatVenue: 'সেনাকুঞ্জ কনভেনশন হল, ঢাকা',
  boubhatMap: 'https://maps.google.com/?q=Sena+Kunja+Dhaka',
  mainVenueName: 'দ্য অলিভস',
  mainVenueAddress: 'গুলশান, ঢাকা ১২১২, বাংলাদেশ',
  mainVenueMap: 'https://maps.google.com/?q=Gulshan+Dhaka+1212',
  customNote:
    'আসসালামু আলাইকুম। পরম করুণাময় মহান আল্লাহ তায়ালার অশেষ রহমতে আমাদের প্রিয় সন্তানদের শুভ বিবাহ অনুষ্ঠানের আয়োজন করা হয়েছে। উক্ত মাঙ্গলিক অনুষ্ঠানে আপনার/আপনাদের সবান্ধব উপস্থিতি ও দোয়া আমাদের একান্ত কাম্য।',
};

const UI_STRINGS = {
  bn: {
    editBtn: 'তথ্য পরিবর্তন করুন',
    weddingInviteTitle: 'বিয়ের নিমন্ত্রণ',
    startJourney: 'যাত্রা শুরু করুন',
    fromTwoFamilies: 'দুই পরিবারের পক্ষ থেকে',
    cordialInviteSub: 'তাদের বিয়ের অনুষ্ঠানে সাদর আমন্ত্রণ',
    sadarNimantran: 'সাদর নিমন্ত্রণ',
    regards: 'বিনীত নিবেদক',
    unionBadge: 'শুভ পরিণয়',
    twoHomesOneFest: 'দুই ঘর, এক উৎসব',
    groomTag: 'বর / পাত্র',
    brideTag: 'কনে / পাত্রী',
    saveTheDates: 'আমাদের আনন্দঘন মুহূর্ত',
    itineraryTitle: 'অনুষ্ঠানসূচি',
    event1Badge: 'পর্ব ১ • গায়ে হলুদ',
    holudHeading: 'গায়ে হলুদ',
    holudSub: 'হলুদ, গান আর রঙিন উৎসবের সন্ধ্যা',
    event2Badge: 'পর্ব ২ • শুভ বিবাহ',
    biyeHeading: 'বিয়ে',
    biyeSub: 'দোয়া ও ভালোবাসায় নতুন জীবনের পথচলা',
    event3Badge: 'পর্ব ৩ • প্রীতিভোজ',
    boubhatHeading: 'বউভাত',
    boubhatSub: 'নববধূ বরণ ও প্রীতিভোজের আমন্ত্রণ',
    viewLocation: 'লোকেশন দেখুন',
    addCalendar: 'ক্যালেন্ডারে যুক্ত করুন',
    waitingForDay: 'মাহেন্দ্রক্ষণের অপেক্ষায়',
    countingDays: 'দিন গুনছি',
    days: 'দিন',
    hours: 'ঘণ্টা',
    minutes: 'মিনিট',
    seconds: 'সেকেন্ড',
    venueTitle: 'অনুষ্ঠানস্থল',
    openGoogleMaps: 'গুগল ম্যাপে দেখুন',
    copyAddress: 'ঠিকানা কপি করুন',
    awaitingPresence: 'আপনার উপস্থিতির অপেক্ষায় রইলাম',
    awaitingSub: 'আন্তরিক শুভেচ্ছা ও ভালোবাসাসহ',
    getFinalLinkBtn: 'পেমেন্ট করে ফাইনাল লিংক নিন (৳৯৯)',
    editDetailsShort: 'তথ্য এডিট করুন',
  },
  en: {
    editBtn: 'Edit Details',
    weddingInviteTitle: 'WEDDING INVITATION',
    startJourney: 'Start the Journey',
    fromTwoFamilies: 'FROM BOTH FAMILIES',
    cordialInviteSub: 'Cordially invite you to the wedding celebration of',
    sadarNimantran: 'Cordial Invitation',
    regards: 'With Warm Regards',
    unionBadge: 'SACRED UNION',
    twoHomesOneFest: 'Two Homes, One Celebration',
    groomTag: 'THE GROOM',
    brideTag: 'THE BRIDE',
    saveTheDates: 'SAVE THE DATES',
    itineraryTitle: 'Wedding Itinerary',
    event1Badge: 'PART 1 • HALDI CEREMONY',
    holudHeading: 'Gaye Holud',
    holudSub: 'An evening of turmeric, songs & colourful festivities',
    event2Badge: 'PART 2 • WEDDING CEREMONY',
    biyeHeading: 'Biye (Wedding)',
    biyeSub: 'Stepping into a new life with prayers & love',
    event3Badge: 'PART 3 • RECEPTION',
    boubhatHeading: 'Boubhat (Reception)',
    boubhatSub: 'Welcoming the bride & royal wedding feast',
    viewLocation: 'View Location',
    addCalendar: 'Add to Calendar',
    waitingForDay: 'COUNTING EVERY MOMENT',
    countingDays: 'Counting the Days',
    days: 'Days',
    hours: 'Hours',
    minutes: 'Mins',
    seconds: 'Secs',
    venueTitle: 'Main Venue',
    openGoogleMaps: 'Open in Google Maps',
    copyAddress: 'Copy Address',
    awaitingPresence: 'We Await Your Gracious Presence',
    awaitingSub: 'With heartfelt love & warm wishes',
    getFinalLinkBtn: 'Pay ৳99 & Get Final Link',
    editDetailsShort: 'Edit Info',
  },
};

const BKASH_NUMBER = '01799615706';

function toBengaliDigits(num: number): string {
  const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(num)
    .padStart(2, '0')
    .replace(/\d/g, (d) => bnDigits[Number(d)]);
}

function getSafeMapUrl(customUrl: string, fallbackQuery: string): string {
  const trimmed = customUrl.trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fallbackQuery)}`;
}

function WeddingCarSvg({ flipped = false, green = false }: { flipped?: boolean; green?: boolean }) {
  return (
    <svg viewBox="0 0 140 70" className={`w-full h-auto ${flipped ? '-scale-x-100' : ''}`}>
      <path d="M35,34 Q65,44 98,34" fill="none" stroke="#f59e0b" strokeWidth="4" strokeDasharray="4 2" />
      {!green && (
        <path d="M45,16 Q70,24 95,16" fill="none" stroke="#ef4444" strokeWidth="3" strokeDasharray="3 2" />
      )}
      <path
        d="M42,32 L52,14 L92,14 L104,32 Z"
        fill={green ? '#059669' : '#dc2626'}
        stroke={green ? '#064e3b' : '#7f1d1d'}
        strokeWidth="2"
      />
      <polygon points="54,17 69,17 69,30 46,30" fill="#fef3c7" />
      <polygon points="73,17 90,17 99,30 73,30" fill="#fef3c7" />
      <rect
        x="16"
        y="31"
        width="108"
        height="22"
        rx="8"
        fill={green ? '#047857' : '#b91c1c'}
        stroke={green ? '#fbbf24' : '#f59e0b'}
        strokeWidth="2"
      />
      <line x1="20" y1="42" x2="120" y2="42" stroke="#fbbf24" strokeWidth="2.5" />
      <circle cx="122" cy="39" r="4" fill="#fef08a" />
      <circle cx="40" cy="54" r="10" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2" />
      <circle cx="40" cy="54" r="4" fill="#f59e0b" />
      <circle cx="102" cy="54" r="10" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2" />
      <circle cx="102" cy="54" r="4" fill="#f59e0b" />
    </svg>
  );
}

export default function WeddingRickshaw({ onNavigate }: WeddingRickshawProps) {
  const [formData, setFormData] = useState<WeddingData>(() => ({ ...DEFAULT_WEDDING_DATA }));
  const [view, setView] = useState<'form' | 'preview' | 'checkout'>('form');
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [musicEnabled, setMusicEnabled] = useState(false);
  const [gateOpening, setGateOpening] = useState(false);

  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // Checkout state
  const [senderBkash, setSenderBkash] = useState('');
  const [txnId, setTxnId] = useState('');
  const [customerWhatsapp, setCustomerWhatsapp] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [receiptData, setReceiptData] = useState<{
    formattedSender: string;
    txnId: string;
    waUrl: string;
    fullText: string;
  } | null>(null);
  const [copiedOrder, setCopiedOrder] = useState(false);

  const nimantranRef = useRef<HTMLElement>(null);
  const previewContainerRef = useRef<HTMLDivElement>(null);

  useOccasionMusic('wedding', view === 'preview', musicEnabled);

  const dict = UI_STRINGS[lang];

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2800);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Countdown timer
  useEffect(() => {
    const update = () => {
      const targetTime = new Date(`${formData.weddingIsoDate || '2027-01-29'}T19:00:00`).getTime();
      const diff = Math.max(0, (Number.isNaN(targetTime) ? Date.now() : targetTime) - Date.now());
      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [formData.weddingIsoDate]);

  // Scroll-driven car animation in preview mode
  useEffect(() => {
    if (view !== 'preview') return;

    const updateCars = () => {
      const root = previewContainerRef.current;
      if (!root) return;
      const roadStrips = root.querySelectorAll<HTMLElement>('.wed-road-strip');
      const vh = window.innerHeight;
      roadStrips.forEach((strip) => {
        const car = strip.querySelector<HTMLElement>('.wed-car-mover');
        if (!car) return;
        const rect = strip.getBoundingClientRect();
        const stripWidth = strip.offsetWidth;
        const carWidth = car.offsetWidth || 118;
        const speed = parseFloat(car.dataset.speed || '1');
        const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
        const travelRange = stripWidth - carWidth + 40;
        const xPos =
          speed >= 0
            ? -20 + progress * travelRange
            : stripWidth - carWidth + 20 - progress * travelRange;
        car.style.transform = `translateX(${xPos}px)`;
      });
    };

    updateCars();
    window.addEventListener('scroll', updateCars, { passive: true });
    window.addEventListener('resize', updateCars);
    return () => {
      window.removeEventListener('scroll', updateCars);
      window.removeEventListener('resize', updateCars);
    };
  }, [view]);

  const updateField = (key: keyof WeddingData, val: string) => {
    setFormData((prev) => ({ ...prev, [key]: val }));
  };

  const openPreview = () => {
    unlockOccasionAudio();
    setView('preview');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const switchToForm = () => {
    setView('form');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartJourney = () => {
    unlockOccasionAudio();
    setGateOpening(true);
    window.setTimeout(() => {
      setGateOpening(false);
      nimantranRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 550);
  };

  const downloadICS = (type: 'holud' | 'biye' | 'boubhat') => {
    const baseDateStr = (formData.weddingIsoDate || '2027-01-29').replace(/-/g, '');
    let title = `${formData.groomName} ও ${formData.brideName} - বিয়ে`;
    let location = formData.biyeVenue;
    const description = `${formData.hostFamilies} এর পক্ষ থেকে সাদর আমন্ত্রণ।`;

    if (type === 'holud') {
      title = `${formData.groomName} ও ${formData.brideName} - গায়ে হলুদ`;
      location = formData.holudVenue;
    } else if (type === 'boubhat') {
      title = `${formData.groomName} ও ${formData.brideName} - বউভাত`;
      location = formData.boubhatVenue;
    }

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Digital Wedding Invitation//BN',
      'BEGIN:VEVENT',
      `DTSTART:${baseDateStr}T180000`,
      `DTEND:${baseDateStr}T220000`,
      `SUMMARY:${title}`,
      `LOCATION:${location}`,
      `DESCRIPTION:${description}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${type}-invitation.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('ক্যালেন্ডার ইভেন্ট ডাউনলোড হয়েছে! 📅');
  };

  const formatCountdownNum = (n: number) =>
    lang === 'bn' ? toBengaliDigits(n) : String(n).padStart(2, '0');

  const handleCopyBkash = async () => {
    const ok = await copyFullOrderText(BKASH_NUMBER);
    showToast(ok ? `bKash নম্বর কপি হয়েছে: ${BKASH_NUMBER}` : `নম্বর: ${BKASH_NUMBER}`);
  };

  const handleSubmitCheckout = () => {
    setCheckoutError(null);
    const rawNum = senderBkash.replace(/[^0-9]/g, '');
    const cleanTxn = txnId.trim().toUpperCase();

    if (rawNum.length < 10) {
      setCheckoutError('অনুগ্রহ করে যে নম্বর থেকে টাকা পাঠিয়েছেন (যেমন 017XXXXXXXX) তা সঠিকভাবে লিখুন।');
      return;
    }
    if (cleanTxn.length < 6) {
      setCheckoutError('অনুগ্রহ করে বিকাশের সঠিক Transaction ID (TxnID) লিখুন।');
      return;
    }

    const formattedSender = `+880 ${rawNum.replace(/^880/, '')}`;
    const fullText = [
      `💍 *New Digital Wedding Invitation Order (Rickshaw Art) — ৳99*`,
      ``,
      `👰🤵 *Couple & Families:*`,
      `• *Groom:* ${formData.groomName}`,
      `• *Groom Parents:* ${formData.groomParents}`,
      `• *Bride:* ${formData.brideName}`,
      `• *Bride Parents:* ${formData.brideParents}`,
      `• *Host Families:* ${formData.hostFamilies}`,
      `• *Preferred Language:* ${lang === 'bn' ? 'বাংলা (Bengali)' : 'English'}`,
      ``,
      `🌼 *Gaye Holud (পর্ব ১):*`,
      `• *Date:* ${formData.holudDate}`,
      `• *Time:* ${formData.holudTime}`,
      `• *Venue:* ${formData.holudVenue}`,
      `• *Map:* ${formData.holudMap || '(Auto search)'}`,
      ``,
      `🎊 *Biye / Wedding (মূল অনুষ্ঠান):*`,
      `• *Countdown Date (ISO):* ${formData.weddingIsoDate}`,
      `• *Display Date:* ${formData.biyeDate}`,
      `• *Time:* ${formData.biyeTime}`,
      `• *Venue:* ${formData.biyeVenue}`,
      `• *Map:* ${formData.biyeMap || '(Auto search)'}`,
      ``,
      `🍛 *Boubhat / Reception (পর্ব ৩):*`,
      `• *Date:* ${formData.boubhatDate}`,
      `• *Time:* ${formData.boubhatTime}`,
      `• *Venue:* ${formData.boubhatVenue}`,
      `• *Map:* ${formData.boubhatMap || '(Auto search)'}`,
      ``,
      `📍 *Main Venue Signboard:*`,
      `• *Venue Name:* ${formData.mainVenueName}`,
      `• *Address:* ${formData.mainVenueAddress}`,
      `• *Map:* ${formData.mainVenueMap || '(Auto search)'}`,
      ``,
      `💌 *Custom Invitation Message:*`,
      formData.customNote,
      ``,
      `💳 *Payment Details (bKash ৳99):*`,
      `• *Sender bKash:* ${formattedSender}`,
      `• *TxnID:* ${cleanTxn}`,
      `• *Paid To:* ${BKASH_NUMBER}`,
      customerWhatsapp.trim() ? `• *Customer WhatsApp:* ${customerWhatsapp.trim()}` : '',
      customerEmail.trim() ? `• *Customer Email:* ${customerEmail.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = triggerWhatsAppSend(fullText);
    setReceiptData({
      formattedSender,
      txnId: cleanTxn,
      waUrl,
      fullText,
    });
    showToast('✅ WhatsApp-এ অর্ডারের সব তথ্য পাঠানো হচ্ছে!');
  };

  return (
    <div
      className="min-h-screen antialiased selection:bg-amber-200 selection:text-red-900 bg-[#f3efe6] text-slate-800"
      style={{ fontFamily: "'Hind Siliguri', sans-serif" }}
    >
      {/* Floating Toast */}
      {toastMsg && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
          <div className="bg-slate-900 text-white px-5 py-3 rounded-full shadow-2xl text-sm font-medium flex items-center gap-2 border border-amber-400/40">
            <span>✨</span>
            <span>{toastMsg}</span>
          </div>
        </div>
      )}

      {/* ===================================================== */}
      {/* STEP 1: WEDDING DETAILS FORM                          */}
      {/* ===================================================== */}
      {view === 'form' && (
        <main className="min-h-screen py-6 px-3 sm:px-6 bg-gradient-to-b from-amber-50 via-orange-50/70 to-emerald-50/60">
          <div className="max-w-2xl mx-auto">
            {/* Back bar */}
            <div className="flex items-center justify-between mb-4">
              <button
                type="button"
                onClick={() => onNavigate('wedding')}
                className="px-3.5 py-2 rounded-xl bg-white hover:bg-amber-50 border border-amber-200 text-slate-800 text-xs sm:text-sm font-bold shadow-xs transition cursor-pointer"
              >
                ← Wedding ফোল্ডারে ফিরুন
              </button>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-extrabold border border-emerald-300">
                মাত্র ৳৯৯ · 80% Off
              </span>
            </div>

            {/* Header Card */}
            <div className="wed-rickshaw-frame rounded-2xl p-5 sm:p-7 mb-6 text-center bg-white">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-50 text-red-700 text-xs font-semibold border border-red-200 mb-3">
                <span>🇧🇩 ডিজিটাল বিয়ের কার্ড মেকার (রিকশা আর্ট)</span>
              </div>
              <h1
                className="text-3xl sm:text-4xl text-red-700 mb-2"
                style={{ fontFamily: "'Galada', cursive" }}
              >
                বিয়ের ডিজিটাল নিমন্ত্রণপত্র তৈরি করুন
              </h1>
              <p className="text-slate-600 text-sm sm:text-base max-w-lg mx-auto">
                নিচের ফর্মে পাত্র-পাত্রী ও অনুষ্ঠানের তথ্য দিন। সাবমিট করলেই তৈরি হয়ে যাবে ঐতিহ্যবাহী
                রিকশা আর্ট ও অ্যানিমেটেড গাড়ির যাত্রাসহ চমৎকার ডিজিটাল নিমন্ত্রণপত্র!
              </p>

              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setFormData({ ...DEFAULT_WEDDING_DATA });
                    showToast('ডেমো তথ্য লোড করা হয়েছে! 🌼');
                  }}
                  className="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs sm:text-sm font-semibold border border-amber-300 transition flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <span>🔄</span> ডেমো তথ্য লোড করুন
                </button>
                <button
                  type="button"
                  onClick={openPreview}
                  className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold transition flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <span>👁️</span> সরাসরি প্রিভিউ দেখুন
                </button>
              </div>
            </div>

            {/* Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                openPreview();
                showToast('নিমন্ত্রণপত্র প্রিভিউ তৈরি হয়েছে! ✨');
              }}
              className="space-y-5"
            >
              {/* Section 1: Couple & Family Info */}
              <section className="bg-white rounded-2xl shadow-md border border-amber-200/80 overflow-hidden">
                <div className="bg-gradient-to-r from-red-700 to-red-600 px-5 py-3.5 flex items-center justify-between">
                  <h2 className="text-white font-bold text-base sm:text-lg flex items-center gap-2">
                    <span>💍</span> পাত্র ও পাত্রীর তথ্য
                  </h2>
                  <span className="text-red-100 text-xs">আবশ্যিক</span>
                </div>
                <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      পাত্রের নাম (Groom Name)
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.groomName}
                      onChange={(e) => updateField('groomName', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
                      placeholder="যেমন: আরিয়ান"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      পাত্রীর নাম (Bride Name)
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.brideName}
                      onChange={(e) => updateField('brideName', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
                      placeholder="যেমন: মেহরিন"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      পাত্রের পিতা-মাতার নাম ও পরিচয়
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.groomParents}
                      onChange={(e) => updateField('groomParents', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      পাত্রীর পিতা-মাতার নাম ও পরিচয়
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.brideParents}
                      onChange={(e) => updateField('brideParents', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      আয়োজক পরিবারের নাম (Host Families)
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.hostFamilies}
                      onChange={(e) => updateField('hostFamilies', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
                    />
                  </div>
                </div>
              </section>

              {/* Section 2: Gaye Holud */}
              <section className="bg-white rounded-2xl shadow-md border border-amber-200/80 overflow-hidden">
                <div className="bg-gradient-to-r from-amber-500 to-yellow-500 px-5 py-3.5 flex items-center justify-between">
                  <h2 className="text-slate-900 font-bold text-base sm:text-lg flex items-center gap-2">
                    <span>🌼</span> গায়ে হলুদ (Gaye Holud)
                  </h2>
                  <span className="text-amber-950 text-xs font-medium">পর্ব ১</span>
                </div>
                <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">তারিখ</label>
                    <input
                      type="text"
                      required
                      value={formData.holudDate}
                      onChange={(e) => updateField('holudDate', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">সময়</label>
                    <input
                      type="text"
                      required
                      value={formData.holudTime}
                      onChange={(e) => updateField('holudTime', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-1">স্থান / ঠিকানা</label>
                    <input
                      type="text"
                      required
                      value={formData.holudVenue}
                      onChange={(e) => updateField('holudVenue', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      গুগল ম্যাপ লিংক (ঐচ্ছিক)
                    </label>
                    <input
                      type="url"
                      value={formData.holudMap}
                      onChange={(e) => updateField('holudMap', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none"
                      placeholder="https://maps.google.com/..."
                    />
                  </div>
                </div>
              </section>

              {/* Section 3: Biye */}
              <section className="bg-white rounded-2xl shadow-md border border-emerald-200 overflow-hidden">
                <div className="bg-gradient-to-r from-emerald-700 to-teal-700 px-5 py-3.5 flex items-center justify-between">
                  <h2 className="text-white font-bold text-base sm:text-lg flex items-center gap-2">
                    <span>🎊</span> বিয়ে (Wedding / Biye)
                  </h2>
                  <span className="text-emerald-100 text-xs font-medium">মূল অনুষ্ঠান</span>
                </div>
                <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      কাউন্টডাউনের জন্য বিয়ের তারিখ
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.weddingIsoDate}
                      onChange={(e) => updateField('weddingIsoDate', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-emerald-600 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      বাংলায় প্রদর্শিত তারিখ
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.biyeDate}
                      onChange={(e) => updateField('biyeDate', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-emerald-600 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">সময়</label>
                    <input
                      type="text"
                      required
                      value={formData.biyeTime}
                      onChange={(e) => updateField('biyeTime', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-emerald-600 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      গুগল ম্যাপ লিংক (ঐচ্ছিক)
                    </label>
                    <input
                      type="url"
                      value={formData.biyeMap}
                      onChange={(e) => updateField('biyeMap', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-emerald-600 outline-none"
                      placeholder="https://maps.google.com/..."
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-1">স্থান / ঠিকানা</label>
                    <input
                      type="text"
                      required
                      value={formData.biyeVenue}
                      onChange={(e) => updateField('biyeVenue', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-emerald-600 outline-none"
                    />
                  </div>
                </div>
              </section>

              {/* Section 4: Boubhat */}
              <section className="bg-white rounded-2xl shadow-md border border-rose-200 overflow-hidden">
                <div className="bg-gradient-to-r from-rose-700 to-pink-700 px-5 py-3.5 flex items-center justify-between">
                  <h2 className="text-white font-bold text-base sm:text-lg flex items-center gap-2">
                    <span>🍛</span> বউভাত (Reception / Boubhat)
                  </h2>
                  <span className="text-rose-100 text-xs font-medium">পর্ব ৩</span>
                </div>
                <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">তারিখ</label>
                    <input
                      type="text"
                      required
                      value={formData.boubhatDate}
                      onChange={(e) => updateField('boubhatDate', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">সময়</label>
                    <input
                      type="text"
                      required
                      value={formData.boubhatTime}
                      onChange={(e) => updateField('boubhatTime', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-1">স্থান / ঠিকানা</label>
                    <input
                      type="text"
                      required
                      value={formData.boubhatVenue}
                      onChange={(e) => updateField('boubhatVenue', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      গুগল ম্যাপ লিংক (ঐচ্ছিক)
                    </label>
                    <input
                      type="url"
                      value={formData.boubhatMap}
                      onChange={(e) => updateField('boubhatMap', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 outline-none"
                      placeholder="https://maps.google.com/..."
                    />
                  </div>
                </div>
              </section>

              {/* Section 5: Main Venue & Custom Note */}
              <section className="bg-white rounded-2xl shadow-md border border-indigo-200 overflow-hidden">
                <div className="bg-gradient-to-r from-indigo-900 to-slate-800 px-5 py-3.5 flex items-center justify-between">
                  <h2 className="text-white font-bold text-base sm:text-lg flex items-center gap-2">
                    <span>📍</span> মূল অনুষ্ঠানস্থল ও নিমন্ত্রণ বার্তা
                  </h2>
                  <span className="text-indigo-200 text-xs font-medium">হাইওয়ে সাইনবোর্ড</span>
                </div>
                <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      মূল ভেন্যুর নাম
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.mainVenueName}
                      onChange={(e) => updateField('mainVenueName', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-indigo-600 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      বিস্তারিত ঠিকানা
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.mainVenueAddress}
                      onChange={(e) => updateField('mainVenueAddress', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-indigo-600 outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      মূল ভেন্যুর গুগল ম্যাপ লিংক
                    </label>
                    <input
                      type="url"
                      value={formData.mainVenueMap}
                      onChange={(e) => updateField('mainVenueMap', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-indigo-600 outline-none"
                      placeholder="https://maps.google.com/..."
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      বিশেষ নিমন্ত্রণ বার্তা
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={formData.customNote}
                      onChange={(e) => updateField('customNote', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-indigo-600 outline-none"
                    />
                  </div>
                </div>
              </section>

              <div className="pt-2 pb-10">
                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-red-700 via-red-600 to-amber-600 hover:from-red-800 hover:to-amber-700 text-white font-bold text-lg shadow-xl transition transform active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>নিমন্ত্রণপত্র প্রিভিউ দেখুন ✨</span>
                </button>
              </div>
            </form>
          </div>
        </main>
      )}

      {/* ===================================================== */}
      {/* STEP 2: ANIMATED INVITATION PREVIEW (NO LINK BEFORE PAY) */}
      {/* ===================================================== */}
      {view === 'preview' && (
        <div className="min-h-screen bg-stone-200 flex justify-center">
          <div
            ref={previewContainerRef}
            className="w-full max-w-[460px] bg-[#fffdf7] min-h-screen shadow-2xl relative overflow-x-hidden border-x border-amber-200"
          >
            {/* Sticky Header */}
            <header className="sticky top-0 z-40 px-3 py-2.5 bg-white/90 backdrop-blur-md border-b border-amber-200/70 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={switchToForm}
                className="px-3 py-1.5 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold flex items-center gap-1 transition shadow-xs cursor-pointer"
              >
                <span>←</span>
                <span>{dict.editBtn}</span>
              </button>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setView('checkout')}
                  className="px-2.5 py-1 rounded-full bg-[#e2136e] hover:bg-[#c8105f] text-white text-xs font-bold shadow-xs cursor-pointer"
                >
                  💳 ৳99
                </button>

                <button
                  type="button"
                  onClick={() => setLang((prev) => (prev === 'bn' ? 'en' : 'bn'))}
                  className="px-2.5 py-1 rounded-full bg-emerald-800 text-white text-xs font-bold tracking-wide shadow-xs flex items-center gap-1.5 border border-emerald-600 cursor-pointer"
                >
                  <span
                    className={
                      lang === 'en'
                        ? 'bg-white text-emerald-900 px-1.5 py-0.5 rounded-full'
                        : 'opacity-65'
                    }
                  >
                    EN
                  </span>
                  <span className="text-emerald-300">|</span>
                  <span
                    className={
                      lang === 'bn'
                        ? 'bg-white text-emerald-900 px-1.5 py-0.5 rounded-full'
                        : 'opacity-65'
                    }
                  >
                    বাংলা
                  </span>
                </button>

                <button
                  type="button"
                  aria-label="Toggle Music"
                  onClick={() => {
                    unlockOccasionAudio();
                    setMusicEnabled((prev) => {
                      const next = !prev;
                      showToast(next ? 'আবহ সঙ্গীত চালু হয়েছে 🎶' : 'আবহ সঙ্গীত বন্ধ করা হয়েছে');
                      return next;
                    });
                  }}
                  className="w-8 h-8 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center shadow-md transition cursor-pointer"
                >
                  <span>{musicEnabled ? '🔊' : '🔇'}</span>
                </button>
              </div>
            </header>

            {/* Preview Watermark Banner */}
            <div className="bg-amber-100/90 border-b border-amber-300 px-3 py-1.5 text-center text-[11px] font-bold text-amber-950">
              👁️ প্রিভিউ মোড — পেমেন্ট সম্পন্ন করে আপনার নাম ও তথ্য অনুযায়ী ফাইনাল লিংক সংগ্রহ করুন
            </div>

            {/* ACT 1: PERSPECTIVE ROAD HERO GATE */}
            <section
              className={`relative bg-gradient-to-b from-amber-50 via-emerald-50 to-emerald-100 pt-5 pb-0 overflow-hidden ${
                gateOpening ? 'wed-gate-opening' : ''
              }`}
            >
              {/* Bunting */}
              <div className="px-2 mb-2">
                <svg viewBox="0 0 400 32" className="w-full h-7">
                  <path d="M0,4 Q200,26 400,4" fill="none" stroke="#b91c1c" strokeWidth="2" />
                  <polygon points="20,7 36,10 26,24" fill="#ef4444" />
                  <polygon points="55,11 71,13 61,27" fill="#f59e0b" />
                  <polygon points="90,14 106,15 96,29" fill="#10b981" />
                  <polygon points="125,16 141,17 131,30" fill="#3b82f6" />
                  <polygon points="160,17 176,18 166,31" fill="#ec4899" />
                  <polygon points="195,18 211,18 202,31" fill="#f59e0b" />
                  <polygon points="230,17 246,16 237,30" fill="#10b981" />
                  <polygon points="265,16 281,14 272,29" fill="#ef4444" />
                  <polygon points="300,14 316,12 307,27" fill="#8b5cf6" />
                  <polygon points="335,11 351,8 342,24" fill="#f59e0b" />
                  <polygon points="368,7 382,5 374,20" fill="#10b981" />
                </svg>
              </div>

              {/* Rickshaw-Art Hero Card */}
              <div className="px-4 relative z-20">
                <div className="wed-rickshaw-frame rounded-2xl p-4 sm:p-5 text-center">
                  <div className="wed-rickshaw-inner rounded-xl p-4 bg-gradient-to-b from-amber-50/70 to-white">
                    <svg viewBox="0 0 120 40" className="w-24 h-8 mx-auto mb-1">
                      <path d="M20,38 A40,40 0 0,1 100,38 Z" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
                      <path d="M35,38 A25,25 0 0,1 85,38 Z" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.5" />
                      <circle cx="60" cy="28" r="6" fill="#059669" />
                    </svg>

                    <p className="text-xs sm:text-sm font-bold text-emerald-800 tracking-wide mb-1">
                      {dict.weddingInviteTitle}
                    </p>

                    <h1
                      className="text-3xl sm:text-4xl text-red-700 leading-snug my-1"
                      style={{ fontFamily: "'Galada', cursive" }}
                    >
                      <span>{formData.groomName}</span>
                      <span className="text-amber-600 text-2xl mx-1">ও</span>
                      <span>{formData.brideName}</span>
                    </h1>

                    <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto my-2.5" />

                    <p className="text-sm font-bold text-slate-800">{formData.biyeDate}</p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {formData.mainVenueName}, {formData.mainVenueAddress}
                    </p>
                    <p className="text-xs font-semibold text-red-700 mt-2">{formData.hostFamilies}</p>
                  </div>
                </div>
              </div>

              {/* Perspective Road Scene */}
              <div className="relative h-64 -mt-3 wed-perspective-scene flex flex-col items-center justify-end">
                <svg viewBox="0 0 400 70" className="w-full h-16 absolute top-5 z-10 pointer-events-none">
                  <path d="M30,10 Q200,45 370,10" fill="none" stroke="#475569" strokeWidth="1.5" />
                  <polygon points="75,18 90,21 82,34" fill="#f43f5e" />
                  <polygon points="115,24 130,26 122,39" fill="#fbbf24" />
                  <polygon points="155,28 170,29 162,42" fill="#34d399" />
                  <polygon points="195,29 210,29 202,42" fill="#60a5fa" />
                  <polygon points="235,28 250,26 242,39" fill="#f43f5e" />
                  <polygon points="275,24 290,21 282,34" fill="#fbbf24" />
                  <polygon points="315,18 330,15 322,28" fill="#10b981" />
                </svg>

                <svg viewBox="0 0 400 220" className="w-full h-full absolute inset-0 pointer-events-none">
                  <path d="M0,120 Q100,90 200,115 T400,105 L400,220 L0,220 Z" fill="#bbf7d0" />
                  <path d="M0,135 Q150,115 260,135 T400,125 L400,220 L0,220 Z" fill="#86efac" />
                  <g transform="translate(26, 65)">
                    <polygon points="25,0 5,55 45,55" fill="#15803d" />
                    <polygon points="25,25 0,90 50,90" fill="#166534" />
                    <rect x="21" y="90" width="8" height="22" fill="#78350f" />
                  </g>
                  <g transform="translate(75, 48) scale(0.72)">
                    <polygon points="25,0 5,55 45,55" fill="#22c55e" />
                    <polygon points="25,25 0,90 50,90" fill="#15803d" />
                    <rect x="21" y="90" width="8" height="20" fill="#78350f" />
                  </g>
                  <g transform="translate(324, 65)">
                    <polygon points="25,0 5,55 45,55" fill="#15803d" />
                    <polygon points="25,25 0,90 50,90" fill="#166534" />
                    <rect x="21" y="90" width="8" height="22" fill="#78350f" />
                  </g>
                  <g transform="translate(285, 48) scale(0.72)">
                    <polygon points="25,0 5,55 45,55" fill="#22c55e" />
                    <polygon points="25,25 0,90 50,90" fill="#15803d" />
                    <rect x="21" y="90" width="8" height="20" fill="#78350f" />
                  </g>
                </svg>

                <div className="w-56 h-52 wed-perspective-road relative flex justify-center">
                  <div className="w-2 h-full border-r-4 border-dashed border-white/90" />
                </div>

                <button
                  type="button"
                  onClick={handleStartJourney}
                  className="wed-cta-pulse absolute bottom-12 z-30 px-6 py-3 rounded-full bg-gradient-to-r from-emerald-800 to-teal-700 text-white font-bold text-sm sm:text-base border-2 border-amber-300 flex items-center gap-2 shadow-2xl cursor-pointer"
                >
                  <span>🚗</span>
                  <span>{dict.startJourney}</span>
                  <span>➔</span>
                </button>
              </div>
            </section>

            {/* Road Track 1 */}
            <div className="wed-road-strip">
              <div className="wed-road-dashes" />
              <div className="wed-car-mover" data-speed="1.1">
                <WeddingCarSvg />
              </div>
            </div>

            {/* ACT 2: BISMILLAH & SADAR NIMANTRAN */}
            <section
              ref={nimantranRef}
              className="py-10 px-4 bg-gradient-to-b from-emerald-50/80 via-[#fffdf7] to-amber-50/60"
            >
              <div className="text-center mb-6">
                <p className="text-xs font-semibold text-emerald-800 uppercase tracking-wider mb-1">
                  {dict.fromTwoFamilies}
                </p>
                <h2 className="text-3xl text-red-700" style={{ fontFamily: "'Galada', cursive" }}>
                  {formData.groomName} ও {formData.brideName}
                </h2>
                <p className="text-xs text-slate-600 mt-1">{dict.cordialInviteSub}</p>
              </div>

              <div className="wed-rickshaw-frame rounded-2xl p-4 sm:p-5">
                <div className="wed-rickshaw-inner rounded-xl p-5 text-center bg-[#fffdf7]">
                  <div className="mb-3">
                    <p
                      className="text-2xl sm:text-3xl text-emerald-900 font-bold tracking-wide"
                      dir="rtl"
                      style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                    >
                      بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      পরম করুণাময় অসীম দয়ালু আল্লাহর নামে শুরু করছি
                    </p>
                  </div>

                  <div className="inline-block px-4 py-1 rounded-full bg-red-50 border border-red-200 mb-3">
                    <span
                      className="text-lg font-bold text-red-700"
                      style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                    >
                      {dict.sadarNimantran}
                    </span>
                  </div>

                  <p
                    className="text-sm sm:text-base text-slate-700 leading-relaxed text-justify sm:text-center"
                    style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                  >
                    {formData.customNote}
                  </p>

                  <div className="mt-5 pt-4 border-t border-amber-200">
                    <p className="text-xs text-slate-500">{dict.regards}</p>
                    <p className="font-bold text-base text-emerald-900 mt-0.5">{formData.hostFamilies}</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Road Track 2 */}
            <div className="wed-road-strip">
              <div className="wed-road-dashes" />
              <div className="wed-car-mover" data-speed="-1.05">
                <WeddingCarSvg flipped green />
              </div>
            </div>

            {/* ACT 3: TWO FAMILIES, ONE FESTIVAL */}
            <section className="py-10 px-4 bg-gradient-to-b from-amber-50/70 to-stone-100">
              <div className="text-center mb-6">
                <span className="text-xs font-semibold text-amber-800 bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
                  {dict.unionBadge}
                </span>
                <h2
                  className="text-3xl text-slate-800 mt-2"
                  style={{ fontFamily: "'Galada', cursive" }}
                >
                  {dict.twoHomesOneFest}
                </h2>
              </div>

              <div className="space-y-5">
                <div className="relative rounded-2xl bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-800 text-white p-5 shadow-xl border-4 border-amber-400">
                  <div className="flex items-center justify-between border-b border-emerald-500/50 pb-2 mb-3">
                    <span className="px-3 py-0.5 rounded-full bg-amber-400 text-emerald-950 text-xs font-bold">
                      {dict.groomTag}
                    </span>
                    <span className="text-amber-300 text-lg">🤵</span>
                  </div>
                  <h3
                    className="text-3xl text-amber-300"
                    style={{ fontFamily: "'Galada', cursive" }}
                  >
                    {formData.groomName}
                  </h3>
                  <p
                    className="text-sm text-emerald-50 mt-1.5 leading-relaxed"
                    style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                  >
                    {formData.groomParents}
                  </p>
                </div>

                <div className="flex justify-center -my-2 relative z-10">
                  <div className="w-11 h-11 rounded-full bg-amber-400 border-4 border-white shadow-md flex items-center justify-center text-red-700 font-bold text-lg">
                    ❤
                  </div>
                </div>

                <div className="relative rounded-2xl bg-gradient-to-br from-red-800 via-red-700 to-rose-800 text-white p-5 shadow-xl border-4 border-amber-400">
                  <div className="flex items-center justify-between border-b border-red-500/50 pb-2 mb-3">
                    <span className="px-3 py-0.5 rounded-full bg-amber-400 text-red-950 text-xs font-bold">
                      {dict.brideTag}
                    </span>
                    <span className="text-amber-300 text-lg">👰</span>
                  </div>
                  <h3
                    className="text-3xl text-amber-300"
                    style={{ fontFamily: "'Galada', cursive" }}
                  >
                    {formData.brideName}
                  </h3>
                  <p
                    className="text-sm text-red-50 mt-1.5 leading-relaxed"
                    style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                  >
                    {formData.brideParents}
                  </p>
                </div>
              </div>
            </section>

            {/* Road Track 3 */}
            <div className="wed-road-strip">
              <div className="wed-road-dashes" />
              <div className="wed-car-mover" data-speed="1.15">
                <WeddingCarSvg />
              </div>
            </div>

            {/* ACT 4: CULTURAL PROP EVENT CARDS */}
            <section className="py-10 px-4 bg-gradient-to-b from-stone-100 via-amber-50/40 to-emerald-50/50 space-y-8">
              <div className="text-center">
                <p className="text-xs font-semibold text-red-700 uppercase tracking-wider">
                  {dict.saveTheDates}
                </p>
                <h2
                  className="text-3xl sm:text-4xl text-slate-900 mt-1"
                  style={{ fontFamily: "'Galada', cursive" }}
                >
                  {dict.itineraryTitle}
                </h2>
              </div>

              {/* Event 1: Gaye Holud */}
              <div>
                <svg viewBox="0 0 360 46" className="w-full h-11 -mb-1">
                  <polygon points="15,46 345,46 325,8 35,8" fill="#d97706" stroke="#78350f" strokeWidth="2" />
                  <path
                    d="M15,46 Q35,58 55,46 Q75,58 95,46 Q115,58 135,46 Q155,58 175,46 Q195,58 215,46 Q235,58 255,46 Q275,58 295,46 Q315,58 345,46"
                    fill="#f59e0b"
                    stroke="#78350f"
                    strokeWidth="2"
                  />
                  <rect x="115" y="14" width="130" height="22" rx="4" fill="#fef3c7" stroke="#92400e" strokeWidth="1.5" />
                  <text x="180" y="29" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#78350f">
                    হলুদ মাখা শুরু হবে...
                  </text>
                </svg>

                <div className="rounded-2xl bg-[#1e293b] border-[6px] border-[#92400e] p-5 text-white shadow-xl">
                  <div className="border border-dashed border-amber-300/60 rounded-xl p-4 text-center">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold mb-2">
                      <span>🌼</span>
                      <span>{dict.event1Badge}</span>
                    </div>
                    <h3
                      className="text-3xl text-amber-300 mb-2"
                      style={{ fontFamily: "'Galada', cursive" }}
                    >
                      {dict.holudHeading}
                    </h3>
                    <p className="text-xs text-amber-100/80 mb-3">{dict.holudSub}</p>

                    <div className="space-y-1.5 text-sm bg-slate-900/60 rounded-xl p-3 border border-slate-700">
                      <p className="font-bold text-amber-200">{formData.holudDate}</p>
                      <p className="text-emerald-300 font-semibold">{formData.holudTime}</p>
                      <p className="text-slate-200 text-xs pt-1">{formData.holudVenue}</p>
                    </div>

                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                      <a
                        href={getSafeMapUrl(formData.holudMap, formData.holudVenue)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold flex items-center gap-1.5 transition no-underline"
                      >
                        <span>📍</span> <span>{dict.viewLocation}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => downloadICS('holud')}
                        className="px-3.5 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-white text-xs font-semibold flex items-center gap-1.5 transition border border-slate-500 cursor-pointer"
                      >
                        <span>📅</span> <span>{dict.addCalendar}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Event 2: Biye Painted Truck Card */}
              <div>
                <svg viewBox="0 0 360 54" className="w-full h-12 -mb-1">
                  <path d="M12,54 C12,12 348,12 348,54 Z" fill="#1d4ed8" stroke="#fbbf24" strokeWidth="3" />
                  <path d="M40,54 C40,24 320,24 320,54 Z" fill="#dc2626" stroke="#fde047" strokeWidth="2" />
                  <circle cx="180" cy="34" r="14" fill="#f59e0b" stroke="#fff" strokeWidth="2" />
                  <text x="180" y="38" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#7f1d1d">
                    শুভ
                  </text>
                </svg>

                <div className="rounded-2xl bg-gradient-to-b from-amber-100 via-yellow-50 to-orange-100 border-[6px] border-red-700 p-4 shadow-xl">
                  <div className="border-4 border-emerald-700 rounded-xl p-4 text-center bg-white/90">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 text-red-800 text-xs font-bold mb-2">
                      <span>🎊</span>
                      <span>{dict.event2Badge}</span>
                    </div>
                    <h3
                      className="text-3xl text-red-700 mb-1"
                      style={{ fontFamily: "'Galada', cursive" }}
                    >
                      {dict.biyeHeading}
                    </h3>
                    <p className="text-xs text-slate-600 mb-3">{dict.biyeSub}</p>

                    <div className="space-y-2 text-sm">
                      <div className="bg-red-600 text-white font-bold py-2 px-3 rounded-lg shadow-xs">
                        {formData.biyeDate}
                      </div>
                      <div className="bg-emerald-700 text-white font-semibold py-2 px-3 rounded-lg shadow-xs">
                        {formData.biyeTime}
                      </div>
                      <div className="bg-blue-800 text-amber-200 font-medium py-2 px-3 rounded-lg text-xs shadow-xs">
                        {formData.biyeVenue}
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                      <a
                        href={getSafeMapUrl(formData.biyeMap, formData.biyeVenue)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-bold flex items-center gap-1.5 transition no-underline"
                      >
                        <span>📍</span> <span>{dict.viewLocation}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => downloadICS('biye')}
                        className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                      >
                        <span>📅</span> <span>{dict.addCalendar}</span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 pt-2 border-t-4 border-slate-800 flex items-center justify-between px-3">
                    <div className="flex gap-1.5">
                      <span className="w-4 h-4 rounded-full bg-red-600 border border-slate-900" />
                      <span className="w-4 h-4 rounded-full bg-amber-400 border border-slate-900" />
                    </div>
                    <span className="text-[10px] font-bold tracking-widest uppercase bg-slate-900 text-amber-300 px-2.5 py-0.5 rounded">
                      শুভ বিবাহ • হর্ন বাজাবেন না
                    </span>
                    <div className="flex gap-1.5">
                      <span className="w-4 h-4 rounded-full bg-amber-400 border border-slate-900" />
                      <span className="w-4 h-4 rounded-full bg-red-600 border border-slate-900" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Event 3: Boubhat Calendar Card */}
              <div>
                <div className="rounded-2xl bg-white border-2 border-rose-300 shadow-xl overflow-hidden">
                  <div className="bg-gradient-to-r from-rose-700 via-red-600 to-rose-700 p-3 flex items-center justify-between text-white">
                    <div className="flex gap-2">
                      <span className="w-3 h-3 rounded-full bg-amber-200 shadow-inner" />
                      <span className="w-3 h-3 rounded-full bg-amber-200 shadow-inner" />
                    </div>
                    <span className="text-xs font-bold tracking-wider uppercase">{dict.event3Badge}</span>
                    <div className="flex gap-2">
                      <span className="w-3 h-3 rounded-full bg-amber-200 shadow-inner" />
                      <span className="w-3 h-3 rounded-full bg-amber-200 shadow-inner" />
                    </div>
                  </div>

                  <div className="p-5 text-center bg-gradient-to-b from-rose-50/60 to-white">
                    <h3
                      className="text-3xl text-rose-800 mb-1"
                      style={{ fontFamily: "'Galada', cursive" }}
                    >
                      {dict.boubhatHeading}
                    </h3>
                    <p className="text-xs text-slate-600 mb-4">{dict.boubhatSub}</p>

                    <div className="border-2 border-dashed border-rose-300 rounded-xl p-3.5 bg-white space-y-2 text-sm">
                      <div className="flex items-center justify-center gap-2 font-bold text-rose-900">
                        <span>🗓️</span>
                        <span>{formData.boubhatDate}</span>
                      </div>
                      <div className="flex items-center justify-center gap-2 font-semibold text-emerald-800">
                        <span>⏰</span>
                        <span>{formData.boubhatTime}</span>
                      </div>
                      <div className="flex items-center justify-center gap-2 text-xs text-slate-700 pt-1">
                        <span>🏛️</span>
                        <span>{formData.boubhatVenue}</span>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                      <a
                        href={getSafeMapUrl(formData.boubhatMap, formData.boubhatVenue)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold flex items-center gap-1.5 transition no-underline"
                      >
                        <span>📍</span> <span>{dict.viewLocation}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => downloadICS('boubhat')}
                        className="px-3.5 py-2 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-950 text-xs font-bold flex items-center gap-1.5 transition border border-rose-300 cursor-pointer"
                      >
                        <span>📅</span> <span>{dict.addCalendar}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Road Track 4 */}
            <div className="wed-road-strip">
              <div className="wed-road-dashes" />
              <div className="wed-car-mover" data-speed="-1.1">
                <WeddingCarSvg flipped />
              </div>
            </div>

            {/* ACT 5: LIVE COUNTDOWN WITH DHAKA SKYLINE */}
            <section className="pt-10 pb-8 px-4 bg-gradient-to-b from-amber-50 via-orange-50/70 to-emerald-100/70 relative overflow-hidden">
              <div className="text-center relative z-10 mb-6">
                <p className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">
                  {dict.waitingForDay}
                </p>
                <h2
                  className="text-3xl sm:text-4xl text-red-700 mt-1"
                  style={{ fontFamily: "'Galada', cursive" }}
                >
                  {dict.countingDays}
                </h2>
              </div>

              <svg viewBox="0 0 400 85" className="w-full h-20 opacity-25 -mb-5 pointer-events-none">
                <rect x="10" y="35" width="35" height="50" fill="#475569" />
                <rect x="52" y="20" width="28" height="65" fill="#334155" />
                <rect x="98" y="32" width="4" height="53" fill="#1e293b" />
                <rect x="106" y="24" width="5" height="61" fill="#1e293b" />
                <rect x="115" y="18" width="6" height="67" fill="#1e293b" />
                <rect x="125" y="24" width="5" height="61" fill="#1e293b" />
                <rect x="134" y="32" width="4" height="53" fill="#1e293b" />
                <polygon points="165,85 175,28 235,28 245,85" fill="#334155" />
                <circle cx="205" cy="52" r="10" fill="#f8fafc" />
                <rect x="260" y="25" width="32" height="60" fill="#475569" />
                <rect x="300" y="15" width="38" height="70" fill="#1e293b" />
                <rect x="346" y="38" width="44" height="47" fill="#334155" />
              </svg>

              <div className="grid grid-cols-4 gap-2.5 relative z-10">
                <div className="rounded-2xl bg-gradient-to-b from-amber-300 to-amber-400 p-3 text-center shadow-lg border-2 border-amber-600">
                  <div
                    className="text-2xl sm:text-3xl font-bold text-slate-900"
                    style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                  >
                    {formatCountdownNum(countdown.days)}
                  </div>
                  <div className="text-[11px] font-bold text-amber-950 mt-1">{dict.days}</div>
                </div>
                <div className="rounded-2xl bg-white p-3 text-center shadow-lg border-2 border-emerald-600">
                  <div
                    className="text-2xl sm:text-3xl font-bold text-emerald-800"
                    style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                  >
                    {formatCountdownNum(countdown.hours)}
                  </div>
                  <div className="text-[11px] font-bold text-slate-600 mt-1">{dict.hours}</div>
                </div>
                <div className="rounded-2xl bg-white p-3 text-center shadow-lg border-2 border-red-600">
                  <div
                    className="text-2xl sm:text-3xl font-bold text-red-700"
                    style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                  >
                    {formatCountdownNum(countdown.minutes)}
                  </div>
                  <div className="text-[11px] font-bold text-slate-600 mt-1">{dict.minutes}</div>
                </div>
                <div className="rounded-2xl bg-white p-3 text-center shadow-lg border-2 border-indigo-600">
                  <div
                    className="text-2xl sm:text-3xl font-bold text-indigo-800"
                    style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                  >
                    {formatCountdownNum(countdown.seconds)}
                  </div>
                  <div className="text-[11px] font-bold text-slate-600 mt-1">{dict.seconds}</div>
                </div>
              </div>
            </section>

            {/* ACT 6: MAIN VENUE HIGHWAY SIGNBOARD */}
            <section className="py-10 px-4 bg-gradient-to-b from-emerald-100/70 to-indigo-950">
              <div className="text-center mb-5">
                <h2
                  className="text-3xl text-emerald-950"
                  style={{ fontFamily: "'Galada', cursive" }}
                >
                  {dict.venueTitle}
                </h2>
              </div>

              <div className="rounded-2xl bg-[#046a38] p-2 shadow-2xl border-4 border-slate-200">
                <div className="rounded-xl border-2 border-white p-5 text-white text-center relative">
                  <div className="flex justify-between items-center text-white/90 text-xl font-bold mb-2 px-4">
                    <span>⬆</span>
                    <span className="text-xs uppercase tracking-widest bg-white/15 px-3 py-0.5 rounded-full">
                      গন্তব্য / VENUE
                    </span>
                    <span>⬆</span>
                  </div>

                  <h3
                    className="text-2xl sm:text-3xl font-bold text-amber-300 mt-2"
                    style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                  >
                    {formData.mainVenueName}
                  </h3>
                  <p className="text-sm text-emerald-50 mt-1.5">{formData.mainVenueAddress}</p>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={getSafeMapUrl(
                        formData.mainVenueMap,
                        `${formData.mainVenueName} ${formData.mainVenueAddress}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-md transition no-underline"
                    >
                      <span>🗺️</span>
                      <span>{dict.openGoogleMaps}</span>
                    </a>
                    <button
                      type="button"
                      onClick={async () => {
                        const ok = await copyFullOrderText(
                          `${formData.mainVenueName}, ${formData.mainVenueAddress}`
                        );
                        showToast(ok ? 'ঠিকানা কপি করা হয়েছে! ✨' : 'কপি করা সম্ভব হয়নি।');
                      }}
                      className="py-2.5 px-4 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/60 font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <span>📋</span>
                      <span>{dict.copyAddress}</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex justify-around px-16">
                <div className="w-3 h-10 bg-gradient-to-r from-slate-400 via-slate-200 to-slate-500" />
                <div className="w-3 h-10 bg-gradient-to-r from-slate-400 via-slate-200 to-slate-500" />
              </div>
            </section>

            {/* ACT 7: STARRY NIGHT FINALE & CHECKOUT CTA (NO SHARE LINK BEFORE PAYMENT) */}
            <section className="relative bg-gradient-to-b from-indigo-950 via-[#1b1954] to-[#110f38] text-white pt-8 pb-12 px-4 overflow-hidden">
              <svg viewBox="0 0 400 130" className="w-full h-28 pointer-events-none">
                <path d="M310,25 A22,22 0 1,0 335,52 A18,18 0 1,1 310,25 Z" fill="#fef08a" />
                <circle cx="45" cy="25" r="2" fill="#fff" className="wed-star" />
                <circle cx="95" cy="48" r="1.5" fill="#fde047" className="wed-star" />
                <circle cx="150" cy="20" r="2.2" fill="#fff" className="wed-star" />
                <circle cx="210" cy="42" r="1.8" fill="#fde047" className="wed-star" />
                <circle cx="260" cy="18" r="2" fill="#fff" className="wed-star" />
                <circle cx="365" cy="35" r="2" fill="#fde047" className="wed-star" />
                <path d="M0,70 Q100,105 200,75 T400,70" fill="none" stroke="#94a3b8" strokeWidth="1.2" />
                <circle cx="30" cy="81" r="3.5" fill="#fde047" />
                <circle cx="70" cy="89" r="3.5" fill="#fb7185" />
                <circle cx="110" cy="89" r="3.5" fill="#34d399" />
                <circle cx="150" cy="82" r="3.5" fill="#fde047" />
                <circle cx="230" cy="68" r="3.5" fill="#60a5fa" />
                <circle cx="270" cy="65" r="3.5" fill="#fde047" />
                <circle cx="310" cy="66" r="3.5" fill="#fb7185" />
                <circle cx="350" cy="69" r="3.5" fill="#34d399" />
              </svg>

              <div className="relative -mt-6 mb-4">
                <svg viewBox="0 0 380 155" className="w-full h-auto">
                  <path d="M25,135 L25,95 Q55,60 85,95 L85,135 Z" fill="#27246b" />
                  <rect x="15" y="75" width="6" height="60" fill="#27246b" />
                  <path d="M285,135 L285,92 Q320,55 355,92 L355,135 Z" fill="#27246b" />
                  <rect x="358" y="72" width="6" height="63" fill="#27246b" />
                  <rect x="0" y="135" width="380" height="20" fill="#0f172a" />

                  <g transform="translate(28, 86)">
                    <path d="M18,28 L28,12 L68,12 L80,28 Z" fill="#dc2626" />
                    <rect x="5" y="27" width="88" height="18" rx="6" fill="#b91c1c" stroke="#fbbf24" strokeWidth="1.5" />
                    <circle cx="24" cy="46" r="8" fill="#1e293b" stroke="#e2e8f0" strokeWidth="1.5" />
                    <circle cx="74" cy="46" r="8" fill="#1e293b" stroke="#e2e8f0" strokeWidth="1.5" />
                    <path d="M15,30 Q48,38 82,30" fill="none" stroke="#f59e0b" strokeWidth="3" strokeDasharray="3 2" />
                  </g>

                  <g transform="translate(175, 58)">
                    <ellipse cx="22" cy="14" rx="13" ry="9" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
                    <path d="M22,5 L26,12 L18,12 Z" fill="#dc2626" />
                    <circle cx="22" cy="23" r="8" fill="#fed7aa" />
                    <path d="M10,33 L34,33 L38,76 L6,76 Z" fill="#fffbeb" stroke="#d97706" strokeWidth="1.5" />
                    <path d="M15,33 Q22,54 29,33" fill="none" stroke="#dc2626" strokeWidth="3" />
                  </g>

                  <g transform="translate(222, 62)">
                    <path d="M8,16 Q22,2 36,16 L42,72 L2,72 Z" fill="#b91c1c" opacity="0.9" />
                    <circle cx="22" cy="20" r="7.5" fill="#fed7aa" />
                    <circle cx="22" cy="14" r="2" fill="#fbbf24" />
                    <path d="M11,29 L33,29 L40,73 L4,73 Z" fill="#dc2626" stroke="#fbbf24" strokeWidth="1.5" />
                    <line x1="12" y1="32" x2="34" y2="68" stroke="#fde047" strokeWidth="3" />
                  </g>
                </svg>
              </div>

              <div className="wed-rickshaw-frame rounded-2xl p-4 sm:p-5 text-slate-900">
                <div className="wed-rickshaw-inner rounded-xl p-5 text-center bg-[#fffdf7]">
                  <p
                    className="text-2xl sm:text-3xl text-red-700 leading-snug"
                    style={{ fontFamily: "'Galada', cursive" }}
                  >
                    {dict.awaitingPresence}
                  </p>
                  <p className="text-xs text-slate-600 mt-2">{dict.awaitingSub}</p>

                  <h3
                    className="text-3xl text-emerald-900 mt-3"
                    style={{ fontFamily: "'Galada', cursive" }}
                  >
                    {formData.groomName} ও {formData.brideName}
                  </h3>

                  <p className="text-xs font-bold text-slate-700 mt-1">{formData.biyeDate}</p>
                  <p className="text-xs font-semibold text-amber-800 mt-2">{formData.hostFamilies}</p>

                  <div className="mt-5 pt-4 border-t border-amber-200 flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setView('checkout');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-[#e2136e] to-[#be185d] hover:from-[#c8105f] hover:to-[#9d174d] text-white text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 shadow-lg transition cursor-pointer"
                    >
                      <span>💳</span>
                      <span>{dict.getFinalLinkBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={switchToForm}
                      className="w-full px-4 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <span>✏️</span>
                      <span>{dict.editDetailsShort}</span>
                    </button>
                  </div>
                </div>
              </div>

              <p className="text-center text-[11px] text-indigo-300/70 mt-6">
                বিয়ের ডিজিটাল নিমন্ত্রণপত্র • বাঙালি ঐতিহ্যে নির্মিত
              </p>
            </section>
          </div>
        </div>
      )}

      {/* ===================================================== */}
      {/* STEP 3: bKash ৳99 CHECKOUT & WHATSAPP ORDER SENDER    */}
      {/* ===================================================== */}
      {view === 'checkout' && (
        <div className="min-h-screen bg-[#fff8fa] flex justify-center">
          <div className="w-full max-w-[440px] min-h-screen flex flex-col px-5 pt-4 pb-10 bg-[#fff8fa] shadow-[0_0_40px_rgba(0,0,0,0.05)]">
            <div className="flex items-center justify-between pt-2 pb-4">
              <button
                type="button"
                onClick={() => {
                  setView('preview');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-[34px] h-[34px] rounded-full border border-[#f0dde3] bg-white flex items-center justify-center cursor-pointer text-[#1c191a] text-base"
              >
                ‹
              </button>
              <div className="font-extrabold text-[15px]">bKash Payment</div>
              <div className="w-[34px]" />
            </div>

            <div className="bg-white rounded-[22px] p-5 border border-[#f5d3df] shadow-[0_8px_24px_rgba(28,25,26,0.06)] mb-3.5">
              <div className="flex items-center gap-2.5">
                <span className="text-[24px]">💍</span>
                <div className="text-[18px] font-extrabold text-[#1c191a]">
                  {formData.groomName} ও {formData.brideName} Wedding Card
                </div>
              </div>
              <div className="inline-block bg-[#dcfce7] text-[#15803d] text-[12px] font-extrabold py-1 px-2.5 rounded-full my-2">
                Launch offer · 80% off
              </div>
              <div className="flex justify-between items-baseline border-b border-[#f5e6eb] pb-3 mb-3">
                <span className="text-[#786c70] font-semibold">To pay (bKash)</span>
                <div>
                  <span className="line-through text-[#a39599] text-[14px] mr-1.5">৳499</span>
                  <span className="text-[24px] font-extrabold text-[#e2136e]">৳99</span>
                </div>
              </div>
              <ul className="list-none text-[13px] text-[#1c191a] leading-[1.9] font-semibold">
                <li>✅ Custom rickshaw-art &amp; animated car wedding card</li>
                <li>✅ Live countdown, Google Maps &amp; calendar invite</li>
                <li>✅ Opens on any phone · live for 90 days</li>
              </ul>
            </div>

            {/* Receiver bKash Box */}
            <div
              className="border-2 border-[#f5a9c8] rounded-[22px] p-[18px] mb-3.5 shadow-[0_8px_22px_rgba(226,19,110,0.08)]"
              style={{ background: 'linear-gradient(135deg, #fff0f6 0%, #ffe3ef 100%)' }}
            >
              <div className="flex items-center justify-between mb-2.5">
                <span className="bg-[#e2136e] text-white text-[12px] font-extrabold py-[5px] px-3 rounded-full tracking-[0.4px]">
                  bKash Personal / Send Money
                </span>
                <span className="text-[12px] font-bold text-[#e2136e]">Amount: ৳99</span>
              </div>

              <div className="text-[12.5px] font-bold text-[#3b2730]">এই নম্বরে টাকা পাঠান:</div>
              <div className="flex items-center justify-between bg-white border-[1.5px] border-[#f5b8d0] rounded-[14px] py-3 px-3.5 my-2.5">
                <span className="text-[16px] font-extrabold text-[#e2136e] tracking-[0.4px]">
                  {BKASH_NUMBER}
                </span>
                <button
                  type="button"
                  onClick={handleCopyBkash}
                  className="bg-[#e2136e] text-white border-0 rounded-[10px] py-[7px] px-3 text-[12px] font-bold cursor-pointer"
                >
                  Copy
                </button>
              </div>

              <div className="text-[12.5px] text-[#4a353e] leading-[1.55] font-semibold">
                ১. আপনার <strong>bKash App</strong> বা <strong>*247#</strong> থেকে{' '}
                <strong>{BKASH_NUMBER}</strong> নম্বরে <strong>৳99</strong> Send Money করুন।
                <br />
                ২. টাকা পাঠানোর পর আপনার নম্বর এবং <strong>TxnID</strong> লিখে সাবমিট করলে সব তথ্য সরাসরি WhatsApp-এ চলে যাবে। পেমেন্ট যাচাইয়ের পর আপনার ফাইনাল লিংক দেওয়া হবে।
              </div>
            </div>

            {/* Checkout Inputs */}
            <div className="bg-white rounded-[22px] p-[18px] shadow-[0_8px_24px_rgba(28,25,26,0.06)] border border-[#faebf0] mb-3.5 space-y-3">
              <div>
                <label
                  htmlFor="wed-sender-bkash"
                  className="block text-[13px] font-bold text-[#1c191a] mb-1.5"
                >
                  যে নম্বর থেকে টাকা পাঠিয়েছেন (Sender bKash)
                </label>
                <div className="flex gap-2">
                  <div className="bg-[#fff5f8] border-[1.5px] border-[#f0e1e6] rounded-[14px] py-3 px-3 font-extrabold text-[14px] text-[#1c191a] flex items-center whitespace-nowrap">
                    🇧🇩 +880
                  </div>
                  <input
                    id="wed-sender-bkash"
                    type="tel"
                    maxLength={11}
                    value={senderBkash}
                    onChange={(e) => setSenderBkash(e.target.value)}
                    placeholder="017XXXXXXXX"
                    className="w-full border-[1.5px] border-[#f0e1e6] rounded-[14px] px-4 py-3 text-base font-semibold text-[#1c191a] bg-[#fffcfd] outline-none focus:border-[#e2136e]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="wed-txnid"
                  className="block text-[13px] font-bold text-[#1c191a] mb-1.5"
                >
                  বিকাশ Transaction ID (TxnID)
                </label>
                <input
                  id="wed-txnid"
                  type="text"
                  value={txnId}
                  onChange={(e) => setTxnId(e.target.value.toUpperCase())}
                  placeholder="e.g. 9B74K8L2M1"
                  className="w-full border-[1.5px] border-[#f0e1e6] rounded-[14px] px-4 py-3 text-base font-semibold text-[#1c191a] bg-[#fffcfd] outline-none uppercase focus:border-[#e2136e]"
                />
              </div>

              <div>
                <label
                  htmlFor="wed-cust-wa"
                  className="block text-[13px] font-bold text-[#1c191a] mb-1.5"
                >
                  ফাইনাল লিংক পাওয়ার জন্য আপনার WhatsApp নম্বর
                </label>
                <input
                  id="wed-cust-wa"
                  type="tel"
                  value={customerWhatsapp}
                  onChange={(e) => setCustomerWhatsapp(e.target.value)}
                  placeholder="যেমন: 017XXXXXXXX"
                  className="w-full border-[1.5px] border-[#f0e1e6] rounded-[14px] px-4 py-3 text-sm font-semibold text-[#1c191a] bg-[#fffcfd] outline-none focus:border-[#e2136e]"
                />
              </div>

              <div>
                <label
                  htmlFor="wed-cust-email"
                  className="block text-[13px] font-bold text-[#1c191a] mb-1.5"
                >
                  ইমেইল (ঐচ্ছিক)
                </label>
                <input
                  id="wed-cust-email"
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full border-[1.5px] border-[#f0e1e6] rounded-[14px] px-4 py-3 text-sm font-semibold text-[#1c191a] bg-[#fffcfd] outline-none focus:border-[#e2136e]"
                />
              </div>

              {checkoutError && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-bold text-rose-700">
                  {checkoutError}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleSubmitCheckout}
              className="w-full border-0 rounded-full py-4 px-6 text-base font-bold text-white cursor-pointer flex items-center justify-center gap-2 transition active:scale-[0.98]"
              style={{
                background: 'linear-gradient(135deg, #e0316d 0%, #c81e56 100%)',
                boxShadow: '0 8px 20px rgba(216, 41, 100, 0.28)',
              }}
            >
              Submit TxnID &amp; Send via WhatsApp 📲
            </button>

            {receiptData && (
              <div className="bg-[#ecfdf5] border-[1.5px] border-[#6ee7b7] text-[#065f46] rounded-[18px] p-4 mt-4 text-[13px] leading-[1.6] font-semibold space-y-2.5">
                <div>
                  <strong>✅ TxnID ও বিয়ের সব তথ্য প্রস্তুত হয়েছে!</strong>
                  <br />• <strong>প্রেরকের বিকাশ নম্বর:</strong> {receiptData.formattedSender}
                  <br />• <strong>TxnID:</strong> {receiptData.txnId}
                  <br />• <strong>প্রাপকের নম্বর:</strong> {BKASH_NUMBER}
                  <br />
                  <span className="inline-block mt-1 text-[12px]">
                    নিচের বাটনে ক্লিক করে আপনার পূরণ করা সব তথ্য WhatsApp-এ পাঠিয়ে দিন। পেমেন্ট ভেরিফাই হওয়ার সাথে সাথেই ফাইনাল শেয়ার লিংক পেয়ে যাবেন।
                  </span>
                </div>

                <a
                  href={receiptData.waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-full bg-[#25D366] text-white text-[13.5px] font-extrabold flex items-center justify-center gap-2 no-underline shadow-sm"
                >
                  📲 Send Full Details on WhatsApp
                </a>

                <button
                  type="button"
                  onClick={async () => {
                    const ok = await copyFullOrderText(receiptData.fullText);
                    if (ok) {
                      setCopiedOrder(true);
                      window.setTimeout(() => setCopiedOrder(false), 2000);
                    }
                  }}
                  className="w-full py-2.5 px-4 rounded-full bg-white border border-[#6ee7b7] text-[#065f46] text-[12.5px] font-bold cursor-pointer"
                >
                  {copiedOrder ? '✓ সব তথ্য কপি হয়েছে!' : '📋 Copy Full Order Details'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
