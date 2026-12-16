import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { PageRoute } from '../../types/routes';
import { unlockOccasionAudio, useOccasionMusic } from '../../utils/occasionMusic';
import { copyFullOrderText, triggerWhatsAppSend } from '../../utils/whatsappOrder';

interface WeddingOldDhakaProps {
  onNavigate: (page: PageRoute) => void;
}

interface OldDhakaWeddingData {
  groomName: string;
  brideName: string;
  weddingDateISO: string;
  weddingDateText: string;
  inviteHeaderNote: string;
  storyLine1: string;
  storyLine2: string;
  eventHolud: string;
  eventMehendi: string;
  eventAkd: string;
  eventReception: string;
  teaNote: string;
}

const TOTAL_SCENES = 9;
const BKASH_NUMBER = '01799615706';

function getDefaultWeddingIsoDate(): string {
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + 68);
  return futureDate.toISOString().split('T')[0];
}

function createDefaultData(): OldDhakaWeddingData {
  return {
    groomName: 'রাতিন',
    brideName: 'টুনি',
    weddingDateISO: getDefaultWeddingIsoDate(),
    weddingDateText: '২২ ফেব্রুয়ারি ২০২৭',
    inviteHeaderNote: 'বিসমিল্লাহির রাহমানির রাহিম — আমাদের শুভ বিবাহ অনুষ্ঠানে আপনাদের সাদর আমন্ত্রণ',
    storyLine1: 'প্রথম দেখা পুরান ঢাকার এক বিকেলে, চায়ের কাপে গল্প শুরু।',
    storyLine2: 'সেই থেকে একসাথে পথচলা, আজ জীবনের নতুন অধ্যায়ে পা রাখা।',
    eventHolud: '১৯ ফেব্রুয়ারি ২০২৭ | বিকাল ৪টা\nতাজমহল কমিউনিটি সেন্টার, লালবাগ, ঢাকা',
    eventMehendi: '২০ ফেব্রুয়ারি ২০২৭ | সন্ধ্যা ৬টা\nনিজ বাসভবন, ওয়ারী, পুরান ঢাকা',
    eventAkd: '২১ ফেব্রুয়ারি ২০২৭ | বাদ আসর\nতারা মসজিদ সংলগ্ন কনভেনশন হল',
    eventReception: '২২ ফেব্রুয়ারি ২০২৭ | সন্ধ্যা ৭টা\nসেনাকুঞ্জ কনভেনশন হল, ঢাকা',
    teaNote: 'গরম মালাই চা ও পুরান ঢাকার ঐতিহ্যবাহী বাকরখানি নিয়ে অপেক্ষায় আছি!',
  };
}

function toBengaliDigits(value: number | string): string {
  const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(value).replace(/\d/g, (d) => bnDigits[Number(d)]);
}

const INPUT_CLASS =
  'w-full bg-[#fffaf2] border-[1.5px] border-[#e2c6a8] rounded-xl px-3.5 py-2.5 text-[#4a2c2a] transition focus:outline-none focus:border-[#b84a39] focus:bg-white focus:ring-[3px] focus:ring-[#b84a39]/15';

export default function WeddingOldDhaka({ onNavigate }: WeddingOldDhakaProps) {
  const [formData, setFormData] = useState<OldDhakaWeddingData>(createDefaultData);
  const [uploadedPhotos, setUploadedPhotos] = useState<[string | null, string | null, string | null]>([
    null,
    null,
    null,
  ]);
  const [view, setView] = useState<'form' | 'preview' | 'checkout'>('form');
  const [currentScene, setCurrentScene] = useState(0);
  const [wheelAngle, setWheelAngle] = useState(0);
  const [panelWidth, setPanelWidth] = useState(540);
  const [musicEnabled, setMusicEnabled] = useState(false);

  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const wheelCooldownRef = useRef(false);
  const touchStartRef = useRef({ x: 0, y: 0 });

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

  useOccasionMusic('weddingOldDhaka', view === 'preview', musicEnabled);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const updateField = (key: keyof OldDhakaWeddingData, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const countdownDaysBn = useMemo(() => {
    if (!formData.weddingDateISO) return '৬৮';
    const targetDate = new Date(formData.weddingDateISO);
    const today = new Date();
    const diffTime = targetDate.getTime() - today.getTime();
    const diffDays = Number.isNaN(diffTime)
      ? 68
      : Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
    return toBengaliDigits(diffDays);
  }, [formData.weddingDateISO]);

  const goToScene = useCallback((index: number) => {
    setCurrentScene((prev) => {
      const next = Math.max(0, Math.min(TOTAL_SCENES - 1, index));
      const delta = next - prev;
      setWheelAngle((ang) => ang + (delta !== 0 ? delta * 180 : 90));
      return next;
    });
  }, []);

  const nextScene = useCallback(() => {
    setCurrentScene((prev) => {
      if (prev >= TOTAL_SCENES - 1) return prev;
      setWheelAngle((ang) => ang + 180);
      return prev + 1;
    });
  }, []);

  const prevScene = useCallback(() => {
    setCurrentScene((prev) => {
      if (prev <= 0) return prev;
      setWheelAngle((ang) => ang - 180);
      return prev - 1;
    });
  }, []);

  // Keep viewport width synchronized with preview card container
  useEffect(() => {
    if (view !== 'preview') return;
    const syncWidth = () => {
      if (viewportRef.current) {
        setPanelWidth(viewportRef.current.clientWidth || 540);
      }
    };
    syncWidth();
    window.addEventListener('resize', syncWidth);
    return () => window.removeEventListener('resize', syncWidth);
  }, [view]);

  // Keyboard arrow navigation in preview mode
  useEffect(() => {
    if (view !== 'preview') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextScene();
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') prevScene();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [view, nextScene, prevScene]);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (wheelCooldownRef.current) return;
    const dominantDelta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(dominantDelta) > 15) {
      wheelCooldownRef.current = true;
      if (dominantDelta > 0) nextScene();
      else prevScene();
      window.setTimeout(() => {
        wheelCooldownRef.current = false;
      }, 380);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartRef.current = {
      x: e.changedTouches[0].screenX,
      y: e.changedTouches[0].screenY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const dx = e.changedTouches[0].screenX - touchStartRef.current.x;
    const dy = e.changedTouches[0].screenY - touchStartRef.current.y;
    if (Math.abs(dx) > 40 || Math.abs(dy) > 40) {
      if (Math.abs(dx) >= Math.abs(dy)) {
        if (dx < 0) nextScene();
        else prevScene();
      } else {
        if (dy < 0) nextScene();
        else prevScene();
      }
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>, slotIndex: 0 | 1 | 2) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = typeof ev.target?.result === 'string' ? ev.target.result : null;
      if (!result) return;
      setUploadedPhotos((prev) => {
        const next: [string | null, string | null, string | null] = [...prev] as [
          string | null,
          string | null,
          string | null,
        ];
        next[slotIndex] = result;
        return next;
      });
      showToast(`✅ ছবি ${toBengaliDigits(slotIndex + 1)} যুক্ত হয়েছে!`);
    };
    reader.readAsDataURL(file);
  };

  const clearPhotoSlot = (slotIndex: 0 | 1 | 2) => {
    setUploadedPhotos((prev) => {
      const next: [string | null, string | null, string | null] = [...prev] as [
        string | null,
        string | null,
        string | null,
      ];
      next[slotIndex] = null;
      return next;
    });
  };

  const fillDemoData = () => {
    setFormData(createDefaultData());
    showToast('✨ ডেমো তথ্য পূরণ করা হয়েছে!');
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    unlockOccasionAudio();
    setCurrentScene(0);
    setWheelAngle(0);
    setView('preview');
  };

  const handleCopyBkash = async () => {
    const ok = await copyFullOrderText(BKASH_NUMBER);
    showToast(ok ? `bKash নম্বর কপি হয়েছে: ${BKASH_NUMBER}` : `নম্বর: ${BKASH_NUMBER}`);
  };

  const uploadedPhotoCount = uploadedPhotos.filter(Boolean).length;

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
      `🚲 *New Old Dhaka Wedding Invitation Order — ৳99*`,
      ``,
      `💑 *Couple & Date:*`,
      `• *Groom (বর):* ${formData.groomName}`,
      `• *Bride (কনে):* ${formData.brideName}`,
      `• *Wedding ISO Date:* ${formData.weddingDateISO}`,
      `• *Display Bengali Date:* ${formData.weddingDateText}`,
      `• *Header Note:* ${formData.inviteHeaderNote}`,
      ``,
      `📖 *Our Story (দেয়ালচিত্র):*`,
      `• *Line 1:* ${formData.storyLine1}`,
      `• *Line 2:* ${formData.storyLine2}`,
      ``,
      `🎊 *Events Schedule:*`,
      `• *গায়ে হলুদ:* ${formData.eventHolud.replace(/\n/g, ' | ')}`,
      `• *মেহেদি:* ${formData.eventMehendi.replace(/\n/g, ' | ')}`,
      `• *আকদ:* ${formData.eventAkd.replace(/\n/g, ' | ')}`,
      `• *রিসেপশন:* ${formData.eventReception.replace(/\n/g, ' | ')}`,
      `• *চা-ওয়ালা কর্নার:* ${formData.teaNote}`,
      ``,
      `📸 *Photo Studio Slots:* ${
        uploadedPhotoCount > 0
          ? `${uploadedPhotoCount}টি ছবি সিলেক্ট করা হয়েছে (অনুগ্রহ করে WhatsApp চ্যাটে ছবিগুলো পাঠিয়ে দিন)`
          : 'Default vintage illustrations'
      }`,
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
      className="dhk-paper-texture min-h-screen text-[#4a2c2a] selection:bg-amber-200 selection:text-red-900"
      style={{ fontFamily: "'Hind Siliguri', sans-serif" }}
    >
      {/* Floating Toast */}
      {toastMsg && (
        <div className="fixed bottom-28 left-1/2 -translate-x-1/2 z-[60] bg-[#4a2c2a] text-amber-50 text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full shadow-xl pointer-events-none">
          {toastMsg}
        </div>
      )}

      {/* ===================================================================== */}
      {/* STEP 1: DATA INPUT FORM SCREEN (তথ্য ফর্ম)                           */}
      {/* ===================================================================== */}
      {view === 'form' && (
        <div className="min-h-screen py-6 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-start">
          <div className="w-full max-w-2xl mb-4 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onNavigate('wedding')}
              className="px-3.5 py-2 rounded-xl bg-[#fffaf0] hover:bg-white border border-[#e2c6a8] text-[#8c3224] text-xs sm:text-sm font-bold shadow-xs transition cursor-pointer"
            >
              ← Wedding ফোল্ডারে ফিরুন
            </button>
            <span className="px-3 py-1 rounded-full bg-amber-100 text-[#8c3224] text-xs font-extrabold border border-[#dba672]">
              মাত্র ৳৯৯ · 80% Off
            </span>
          </div>

          <div className="w-full max-w-2xl bg-gradient-to-b from-[#fff8ec] to-[#f9ebd2] rounded-3xl shadow-xl border-2 border-[#e5c49b] overflow-hidden">
            {/* SVG Marigold Banner */}
            <div className="w-full bg-[#b84a39] pt-2 pb-4 px-4 text-center relative overflow-hidden">
              <svg className="w-full h-8 mb-1" viewBox="0 0 600 40" preserveAspectRatio="none">
                <path
                  d="M0,0 Q75,38 150,0 Q225,38 300,0 Q375,38 450,0 Q525,38 600,0"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="6"
                  strokeDasharray="10,4"
                />
                <circle cx="75" cy="19" r="7" fill="#fbbf24" />
                <circle cx="75" cy="19" r="3" fill="#d97706" />
                <circle cx="225" cy="19" r="7" fill="#fbbf24" />
                <circle cx="225" cy="19" r="3" fill="#d97706" />
                <circle cx="375" cy="19" r="7" fill="#fbbf24" />
                <circle cx="375" cy="19" r="3" fill="#d97706" />
                <circle cx="525" cy="19" r="7" fill="#fbbf24" />
                <circle cx="525" cy="19" r="3" fill="#d97706" />
              </svg>
              <span className="inline-block bg-amber-100 text-[#8c3224] text-xs font-bold px-3 py-1 rounded-full mb-1 tracking-wide">
                পুরান ঢাকা ঐতিহ্যবাহী ডিজিটাল কার্ড মেকার
              </span>
              <h1
                className="text-3xl sm:text-4xl text-amber-50 drop-shadow"
                style={{ fontFamily: "'Galada', cursive" }}
              >
                নিমন্ত্রণ পত্র তৈরি করুন
              </h1>
              <p className="text-amber-100/90 text-sm mt-1">
                নিচের তথ্যগুলো পূরণ করে আপনার বিয়ের ডিজিটাল আমন্ত্রণপত্র প্রিভিউ দেখুন
              </p>
            </div>

            {/* Action Quick Bar */}
            <div className="bg-[#f3dfc1] px-5 py-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#e2c6a8]">
              <span className="text-xs sm:text-sm font-medium text-[#6e3b2e]">
                ✨ সহজে শুরু করতে ডেমো তথ্য ব্যবহার করতে পারেন
              </span>
              <button
                type="button"
                onClick={fillDemoData}
                className="bg-amber-600 hover:bg-amber-700 active:scale-95 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-xl shadow transition flex items-center gap-1.5 cursor-pointer"
              >
                <span>🪄</span> ডেমো তথ্য দিয়ে দেখুন
              </button>
            </div>

            {/* Main Form */}
            <form onSubmit={handleFormSubmit} className="p-5 sm:p-8 space-y-6">
              {/* Section 1: Couple Info */}
              <div className="bg-white/70 p-4 sm:p-5 rounded-2xl border border-[#ead2b7] space-y-4">
                <h2
                  className="font-bold text-lg text-[#9e3626] flex items-center gap-2 border-b border-[#ead2b7] pb-2"
                  style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                >
                  <span>💑</span> বর ও কনের পরিচিতি
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1">বরের নাম *</label>
                    <input
                      type="text"
                      required
                      placeholder="যেমন: রাতিন"
                      value={formData.groomName}
                      onChange={(e) => updateField('groomName', e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">কনের নাম *</label>
                    <input
                      type="text"
                      required
                      placeholder="যেমন: টুনি"
                      value={formData.brideName}
                      onChange={(e) => updateField('brideName', e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1">
                      মূল বিয়ের তারিখ (কাউন্টডাউনের জন্য) *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.weddingDateISO}
                      onChange={(e) => updateField('weddingDateISO', e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">
                      কার্ডে প্রদর্শিত বাংলা তারিখ *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="যেমন: ২২ ফেব্রুয়ারি ২০২৭"
                      value={formData.weddingDateText}
                      onChange={(e) => updateField('weddingDateText', e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    আমন্ত্রণ বার্তা (শিরোনামের নিচে)
                  </label>
                  <input
                    type="text"
                    value={formData.inviteHeaderNote}
                    onChange={(e) => updateField('inviteHeaderNote', e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              {/* Section 2: Our Story */}
              <div className="bg-white/70 p-4 sm:p-5 rounded-2xl border border-[#ead2b7] space-y-3">
                <h2
                  className="font-bold text-lg text-[#9e3626] flex items-center gap-2 border-b border-[#ead2b7] pb-2"
                  style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                >
                  <span>📖</span> আমাদের গল্প (দেয়ালচিত্রের জন্য)
                </h2>
                <div>
                  <label className="block text-sm font-semibold mb-1">গল্পের প্রথম অংশ</label>
                  <input
                    type="text"
                    value={formData.storyLine1}
                    onChange={(e) => updateField('storyLine1', e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">গল্পের দ্বিতীয় অংশ</label>
                  <input
                    type="text"
                    value={formData.storyLine2}
                    onChange={(e) => updateField('storyLine2', e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              {/* Section 3: Events Schedule */}
              <div className="bg-white/70 p-4 sm:p-5 rounded-2xl border border-[#ead2b7] space-y-4">
                <h2
                  className="font-bold text-lg text-[#9e3626] flex items-center gap-2 border-b border-[#ead2b7] pb-2"
                  style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                >
                  <span>🎊</span> অনুষ্ঠানের সময়সূচী
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-[#fff8ee] p-3.5 rounded-xl border border-[#edd6bc]">
                    <label className="block text-sm font-bold text-[#b84a39] mb-1">
                      🌼 ইভেন্ট ১: গায়ে হলুদ
                    </label>
                    <textarea
                      rows={2}
                      value={formData.eventHolud}
                      onChange={(e) => updateField('eventHolud', e.target.value)}
                      className={`${INPUT_CLASS} text-sm`}
                    />
                  </div>

                  <div className="bg-[#fff8ee] p-3.5 rounded-xl border border-[#edd6bc]">
                    <label className="block text-sm font-bold text-[#2e7d32] mb-1">
                      🌿 ইভেন্ট ২: মেহেদি সন্ধ্যা
                    </label>
                    <textarea
                      rows={2}
                      value={formData.eventMehendi}
                      onChange={(e) => updateField('eventMehendi', e.target.value)}
                      className={`${INPUT_CLASS} text-sm`}
                    />
                  </div>

                  <div className="bg-[#fff8ee] p-3.5 rounded-xl border border-[#edd6bc]">
                    <label className="block text-sm font-bold text-[#8c3224] mb-1">
                      🕌 ইভেন্ট ৩: আকদ
                    </label>
                    <textarea
                      rows={2}
                      value={formData.eventAkd}
                      onChange={(e) => updateField('eventAkd', e.target.value)}
                      className={`${INPUT_CLASS} text-sm`}
                    />
                  </div>

                  <div className="bg-[#fff8ee] p-3.5 rounded-xl border border-[#edd6bc]">
                    <label className="block text-sm font-bold text-[#b45309] mb-1">
                      🥂 ইভেন্ট ৪: রিসেপশন / বৌভাত
                    </label>
                    <textarea
                      rows={2}
                      value={formData.eventReception}
                      onChange={(e) => updateField('eventReception', e.target.value)}
                      className={`${INPUT_CLASS} text-sm`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-1">
                    ☕ বিশেষ আপ্যায়ন (চা-ওয়ালা কর্নার বার্তা)
                  </label>
                  <input
                    type="text"
                    value={formData.teaNote}
                    onChange={(e) => updateField('teaNote', e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              {/* Section 4: Photo Uploads */}
              <div className="bg-white/70 p-4 sm:p-5 rounded-2xl border border-[#ead2b7] space-y-3">
                <h2
                  className="font-bold text-lg text-[#9e3626] flex items-center gap-2 border-b border-[#ead2b7] pb-2"
                  style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                >
                  <span>📸</span> আমাদের ছবি (ফটো স্টুডিও গ্যালারির জন্য - ঐচ্ছিক)
                </h2>
                <p className="text-xs text-[#7a5248]">
                  ছবি আপলোড না করলে সুন্দর ভিন্টেজ ইলাস্ট্রেশন ফ্রেম স্বয়ংক্রিয়ভাবে দেখাবে।
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {([0, 1, 2] as const).map((slot) => (
                    <div key={slot} className="relative">
                      <label className="cursor-pointer bg-[#fff8ee] hover:bg-amber-50 border-2 border-dashed border-[#d9b38c] rounded-xl p-3 text-center flex flex-col items-center justify-center transition">
                        {uploadedPhotos[slot] ? (
                          <img
                            src={uploadedPhotos[slot] || undefined}
                            alt={`Couple preview ${slot + 1}`}
                            className="w-12 h-12 rounded-lg object-cover mb-1 border border-amber-300"
                          />
                        ) : (
                          <span className="text-xl mb-1">🖼️</span>
                        )}
                        <span className="text-xs font-semibold text-[#8c3224]">
                          {uploadedPhotos[slot]
                            ? '✅ ছবি যুক্ত হয়েছে'
                            : `ছবি ${toBengaliDigits(slot + 1)} নির্বাচন করুন`}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handlePhotoUpload(e, slot)}
                        />
                      </label>
                      {uploadedPhotos[slot] && (
                        <button
                          type="button"
                          onClick={() => clearPhotoSlot(slot)}
                          aria-label={`ছবি ${slot + 1} মুছুন`}
                          className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-600 text-white text-xs font-bold shadow cursor-pointer flex items-center justify-center"
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#b84a39] to-[#963324] hover:from-[#a13d2e] hover:to-[#7c271a] active:scale-[0.99] text-amber-50 font-bold text-lg py-4 px-6 rounded-2xl shadow-lg shadow-red-900/20 transition flex items-center justify-center gap-3 cursor-pointer"
                >
                  <span>🚲</span>
                  <span>কার্ড প্রিভিউ দেখুন</span>
                  <span>→</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* STEP 2: INTERACTIVE OLD DHAKA INVITATION PREVIEW (NO LINK BEFORE PAY) */}
      {/* ===================================================================== */}
      {view === 'preview' && (
        <div className="fixed inset-0 w-full h-full bg-[#e8d5be] flex items-center justify-center overflow-hidden select-none">
          <div
            ref={viewportRef}
            onWheel={handleWheel}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative w-full max-w-[540px] h-full bg-[#fdf5e6] shadow-2xl overflow-hidden flex flex-col justify-between border-x-2 border-[#d4b08c]"
          >
            {/* TOP FLOATING CONTROLS */}
            <div className="absolute top-3 left-3 right-3 z-50 flex items-center justify-between gap-2 pointer-events-none">
              <button
                type="button"
                onClick={() => setView('form')}
                className="pointer-events-auto bg-[#fffaf0]/95 hover:bg-white text-[#8c3224] border border-[#d9b38c] px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold shadow-md flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
              >
                <span>✏️</span> তথ্য এডিট করুন
              </button>

              <div className="flex items-center gap-1.5 pointer-events-auto">
                {/* Music Toggle */}
                <button
                  type="button"
                  onClick={() => {
                    unlockOccasionAudio();
                    setMusicEnabled((prev) => {
                      const next = !prev;
                      showToast(next ? '🎶 আবহ সংগীত চালু হয়েছে' : '🔇 আবহ সংগীত বন্ধ হয়েছে');
                      return next;
                    });
                  }}
                  title="আবহ সংগীত"
                  className="bg-[#fffaf0]/95 hover:bg-white text-[#8c3224] border border-[#d9b38c] w-9 h-9 rounded-full shadow-md flex items-center justify-center text-base transition active:scale-95 cursor-pointer"
                >
                  {musicEnabled ? '🔊' : '🔇'}
                </button>

                {/* Payment CTA (No share link before payment) */}
                <button
                  type="button"
                  onClick={() => setView('checkout')}
                  className="bg-[#e2136e] hover:bg-[#c8105f] text-white px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold shadow-md flex items-center gap-1 transition active:scale-95 cursor-pointer"
                >
                  <span>💳</span> পেমেন্ট (৳99)
                </button>
              </div>
            </div>

            {/* TOP CONTINUOUS HANGING MARIGOLD GARLANDS (গাঁদা ফুলের মালা) */}
            <div className="absolute top-0 left-0 right-0 z-30 pointer-events-none overflow-hidden">
              <svg className="w-full h-14 dhk-sway" viewBox="0 0 540 56" preserveAspectRatio="none">
                <path
                  d="M-10,0 Q65,48 135,0 Q205,48 270,0 Q335,48 405,0 Q475,48 550,0"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="9"
                  strokeLinecap="round"
                />
                <path
                  d="M-10,0 Q65,48 135,0 Q205,48 270,0 Q335,48 405,0 Q475,48 550,0"
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="5"
                  strokeDasharray="6,6"
                />
                <g fill="#d97706">
                  <circle cx="65" cy="26" r="6" />
                  <circle cx="65" cy="36" r="4" fill="#b84a39" />
                  <circle cx="205" cy="26" r="6" />
                  <circle cx="205" cy="36" r="4" fill="#b84a39" />
                  <circle cx="335" cy="26" r="6" />
                  <circle cx="335" cy="36" r="4" fill="#b84a39" />
                  <circle cx="475" cy="26" r="6" />
                  <circle cx="475" cy="36" r="4" fill="#b84a39" />
                </g>
              </svg>
            </div>

            {/* HORIZONTAL PANNING STREET WORLD (9 SCENES) */}
            <div
              className="flex h-full transition-transform duration-300 ease-out will-change-transform"
              style={{ transform: `translateX(-${currentScene * panelWidth}px)` }}
            >
              {/* ==================== SCENE 1: INTRO & COUPLE TITLE ==================== */}
              <section className="dhk-scene-panel bg-[#f8eedc] pt-14 pb-36 px-5">
                <div className="w-full max-w-md mt-1">
                  <svg viewBox="0 0 420 125" className="w-full h-auto drop-shadow-sm">
                    <rect
                      x="10"
                      y="4"
                      width="400"
                      height="8"
                      rx="3"
                      fill="#e5ccb0"
                      stroke="#c49a76"
                      strokeWidth="1.5"
                    />
                    {[32, 168, 304].map((tx) => (
                      <g key={tx} transform={`translate(${tx}, 20)`}>
                        <path
                          d="M0,35 A42,35 0 0,1 84,35 L84,98 L0,98 Z"
                          fill="#c96b59"
                          stroke="#8c3224"
                          strokeWidth="2"
                        />
                        <path
                          d="M6,35 A36,29 0 0,1 78,35 Z"
                          fill="#f7e3c8"
                          stroke="#8c3224"
                          strokeWidth="1.5"
                        />
                        <line x1="42" y1="6" x2="42" y2="98" stroke="#8c3224" strokeWidth="2" />
                        <g stroke="#8c3224" strokeWidth="1.5">
                          {[45, 54, 63, 72, 81].map((ly) => (
                            <React.Fragment key={ly}>
                              <line x1="8" y1={ly} x2="36" y2={ly} />
                              <line x1="48" y1={ly} x2="76" y2={ly} />
                            </React.Fragment>
                          ))}
                        </g>
                      </g>
                    ))}
                  </svg>
                </div>

                <div className="relative w-full max-w-sm bg-[#fffaf2]/95 border-2 border-[#d49b6a] rounded-2xl p-5 text-center shadow-md my-auto">
                  <div className="text-xs text-[#9e3626] font-semibold mb-2 leading-relaxed">
                    {formData.inviteHeaderNote}
                  </div>

                  <div className="my-2">
                    <h1
                      className="text-5xl sm:text-6xl text-[#b84a39] leading-tight"
                      style={{ fontFamily: "'Galada', cursive" }}
                    >
                      {formData.groomName || 'রাতিন'}
                    </h1>
                    <div className="flex items-center justify-center gap-3 my-0.5">
                      <span className="h-[1.5px] w-10 bg-[#d97706]" />
                      <span
                        className="text-lg font-bold text-[#d97706]"
                        style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                      >
                        ও
                      </span>
                      <span className="h-[1.5px] w-10 bg-[#d97706]" />
                    </div>
                    <h1
                      className="text-5xl sm:text-6xl text-[#b84a39] leading-tight"
                      style={{ fontFamily: "'Galada', cursive" }}
                    >
                      {formData.brideName || 'টুনি'}
                    </h1>
                  </div>

                  <div className="mt-3 inline-block bg-[#f9e5c9] border border-[#dba672] px-4 py-1.5 rounded-full">
                    <p className="text-xs text-[#7a4434] font-semibold">শুভ বিবাহ</p>
                    <p
                      className="font-bold text-base text-[#8c3224]"
                      style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                    >
                      {formData.weddingDateText || '২২ ফেব্রুয়ারি ২০২৭'}
                    </p>
                  </div>
                </div>
              </section>

              {/* ==================== SCENE 2: আমাদের গল্প (OUR STORY) ==================== */}
              <section className="dhk-scene-panel bg-[#f4dcd6] pt-16 pb-36 px-5">
                <div className="w-full max-w-md flex justify-around opacity-85">
                  <div className="w-24 h-20 rounded-t-full bg-[#e8bfb6] border-2 border-[#b86b5c] flex items-center justify-center">
                    <div className="w-16 h-14 rounded-t-full border border-[#b86b5c]" />
                  </div>
                  <div className="w-24 h-20 rounded-t-full bg-[#e8bfb6] border-2 border-[#b86b5c] flex items-center justify-center">
                    <div className="w-16 h-14 rounded-t-full border border-[#b86b5c]" />
                  </div>
                </div>

                <div className="w-full max-w-sm bg-[#fff8ee] border-[6px] border-[#c47a49] rounded-xl p-5 shadow-lg text-center relative my-auto">
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#b84a39] text-amber-50 text-xs font-bold px-4 py-1 rounded-full shadow">
                    আমাদের গল্প
                  </div>

                  <svg viewBox="0 0 220 75" className="w-44 h-16 mx-auto my-2">
                    <rect x="10" y="10" width="200" height="55" rx="8" fill="#fdecd2" />
                    <circle cx="170" cy="28" r="10" fill="#fbbf24" />
                    <path d="M40,65 L40,42 Q55,22 70,42 L70,65 Z" fill="#d9826c" />
                    <path d="M85,65 L85,48 Q95,35 105,48 L105,65 Z" fill="#e09f87" />
                    <rect x="125" y="45" width="12" height="14" rx="2" fill="#b84a39" />
                    <rect x="145" y="45" width="12" height="14" rx="2" fill="#d97706" />
                    <path d="M128,40 Q131,34 128,28" stroke="#9ca3af" strokeWidth="1.5" fill="none" />
                    <path d="M148,40 Q151,34 148,28" stroke="#9ca3af" strokeWidth="1.5" fill="none" />
                  </svg>

                  <p
                    className="text-sm sm:text-base text-[#5c3228] leading-relaxed font-medium"
                    style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                  >
                    {formData.storyLine1}
                  </p>
                  <div className="my-2 text-amber-600 text-xs">✦ ✦ ✦</div>
                  <p
                    className="text-sm sm:text-base text-[#5c3228] leading-relaxed font-medium"
                    style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                  >
                    {formData.storyLine2}
                  </p>
                </div>
              </section>

              {/* ==================== SCENE 3: দিন বাকি (COUNTDOWN & BALCONY) ==================== */}
              <section className="dhk-scene-panel bg-[#f6e3ce] pt-14 pb-36 px-5">
                <div className="w-full max-w-sm flex flex-col items-center mt-2">
                  <svg viewBox="0 0 260 110" className="w-64 h-28">
                    <path
                      d="M60,85 L60,35 A70,35 0 0,1 200,35 L200,85 Z"
                      fill="#e5b899"
                      stroke="#9e533b"
                      strokeWidth="2"
                    />
                    <circle cx="130" cy="42" r="12" fill="#f3c19d" />
                    <path d="M118,38 Q130,22 142,38" fill="#2d1e1b" />
                    <circle cx="126" cy="41" r="1.5" fill="#2d1e1b" />
                    <circle cx="134" cy="41" r="1.5" fill="#2d1e1b" />
                    <path d="M126,47 Q130,51 134,47" stroke="#8c3224" strokeWidth="1.5" fill="none" />
                    <path d="M112,75 Q130,54 148,75 Z" fill="#d97706" />
                    <rect
                      x="45"
                      y="72"
                      width="170"
                      height="30"
                      fill="#f8eedc"
                      stroke="#8c3224"
                      strokeWidth="2"
                    />
                    <g stroke="#8c3224" strokeWidth="2">
                      {[65, 85, 105, 125, 145, 165, 185].map((rx) => (
                        <line key={rx} x1={rx} y1="72" x2={rx} y2="102" />
                      ))}
                    </g>
                  </svg>

                  <div className="dhk-sway -mt-2 bg-[#fff9ef] border-4 border-[#b86b35] rounded-2xl px-8 py-5 shadow-xl text-center relative">
                    <div className="absolute -top-5 left-8 w-1 h-5 bg-[#8c4a27]" />
                    <div className="absolute -top-5 right-8 w-1 h-5 bg-[#8c4a27]" />

                    <div
                      className="text-6xl sm:text-7xl text-[#b84a39] leading-none"
                      style={{ fontFamily: "'Galada', cursive" }}
                    >
                      {countdownDaysBn}
                    </div>
                    <div
                      className="font-bold text-xl text-[#5c3228] mt-1"
                      style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                    >
                      দিন বাকি
                    </div>
                    <p className="text-xs text-[#8c5848] mt-1">শুভ বিবাহের প্রহর গোনা শুরু!</p>
                  </div>
                </div>
              </section>

              {/* ==================== SCENE 4: গায়ে হলুদ (GAYE HOLUD) ==================== */}
              <section className="dhk-scene-panel bg-[#fdf0d5] pt-16 pb-36 px-5">
                <div className="w-full max-w-sm my-auto relative">
                  <div className="bg-[#fffaf0] border-2 border-[#f59e0b] rounded-3xl p-6 shadow-lg text-center relative">
                    <div className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full mb-2">
                      <span>🌼</span> হলুদ সন্ধ্যা
                    </div>
                    <h2
                      className="text-4xl sm:text-5xl text-[#d97706] mb-3"
                      style={{ fontFamily: "'Galada', cursive" }}
                    >
                      গায়ে হলুদ
                    </h2>
                    <div className="h-[1px] w-24 bg-amber-300 mx-auto mb-3" />
                    <p
                      className="text-sm sm:text-base text-[#5c3228] whitespace-pre-line leading-relaxed font-semibold"
                      style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                    >
                      {formData.eventHolud}
                    </p>
                  </div>

                  <svg viewBox="0 0 100 100" className="w-20 h-20 absolute -bottom-6 -left-2 drop-shadow">
                    <line x1="15" y1="95" x2="25" y2="25" stroke="#8c4a27" strokeWidth="3" />
                    <line x1="38" y1="95" x2="45" y2="25" stroke="#8c4a27" strokeWidth="3" />
                    <line x1="18" y1="75" x2="40" y2="75" stroke="#8c4a27" strokeWidth="2.5" />
                    <line x1="21" y1="55" x2="42" y2="55" stroke="#8c4a27" strokeWidth="2.5" />
                    <circle cx="32" cy="30" r="8" fill="#f3c19d" />
                    <path d="M25,28 Q32,18 39,28" fill="#2d1e1b" />
                    <rect x="25" y="38" width="14" height="20" rx="4" fill="#b84a39" />
                  </svg>
                </div>
              </section>

              {/* ==================== SCENE 5: মেহেদি (MEHENDI) ==================== */}
              <section className="dhk-scene-panel bg-[#e6efe4] pt-16 pb-36 px-5">
                <div className="w-full max-w-sm my-auto">
                  <div className="bg-[#fffdf9] border-2 border-[#4d8b55] rounded-3xl p-6 shadow-lg text-center relative">
                    <div className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full mb-2">
                      <span>🌿</span> মেহেদি রাঙা রাত
                    </div>
                    <h2
                      className="text-4xl sm:text-5xl text-[#2e7d32] mb-3"
                      style={{ fontFamily: "'Galada', cursive" }}
                    >
                      মেহেদি
                    </h2>
                    <div className="h-[1px] w-24 bg-emerald-300 mx-auto mb-3" />
                    <p
                      className="text-sm sm:text-base text-[#3b4d3b] whitespace-pre-line leading-relaxed font-semibold"
                      style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                    >
                      {formData.eventMehendi}
                    </p>
                  </div>
                </div>
              </section>

              {/* ==================== SCENE 6: আকদ (AKD) ==================== */}
              <section className="dhk-scene-panel bg-[#f7e5cf] pt-16 pb-36 px-5">
                <div className="w-full max-w-sm my-auto">
                  <div className="bg-gradient-to-b from-[#f3d1a4] to-[#fae8cf] border-4 border-[#b87a3d] rounded-t-full rounded-b-2xl p-7 pt-10 shadow-lg text-center">
                    <div className="text-xs font-bold text-[#8c3224] tracking-wider mb-1">
                      ॥ শুভ বিবাহ বন্ধন ॥
                    </div>
                    <h2
                      className="text-4xl sm:text-5xl text-[#8c3224] mb-3"
                      style={{ fontFamily: "'Galada', cursive" }}
                    >
                      আকদ
                    </h2>
                    <div className="h-[1.5px] w-24 bg-[#b87a3d] mx-auto mb-3" />
                    <p
                      className="text-sm sm:text-base text-[#4a2c2a] whitespace-pre-line leading-relaxed font-semibold"
                      style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                    >
                      {formData.eventAkd}
                    </p>
                  </div>
                </div>
              </section>

              {/* ==================== SCENE 7: রিসেপশন (RECEPTION) ==================== */}
              <section className="dhk-scene-panel bg-[#f5dfd9] pt-16 pb-36 px-5">
                <div className="w-full max-w-sm my-auto">
                  <div className="bg-[#fffaf4] border-2 border-[#b84a39] rounded-2xl p-6 shadow-lg text-center relative">
                    <div className="absolute -top-3 left-6 right-6 h-2 bg-[#b84a39] rounded-full" />
                    <div className="inline-flex items-center gap-1.5 bg-red-100 text-[#9e3626] text-xs font-bold px-3 py-1 rounded-full mb-2">
                      <span>🥂</span> প্রীতিভোজ
                    </div>
                    <h2
                      className="text-4xl sm:text-5xl text-[#b84a39] mb-3"
                      style={{ fontFamily: "'Galada', cursive" }}
                    >
                      রিসেপশন
                    </h2>
                    <div className="h-[1px] w-24 bg-red-300 mx-auto mb-3" />
                    <p
                      className="text-sm sm:text-base text-[#4a2c2a] whitespace-pre-line leading-relaxed font-semibold"
                      style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                    >
                      {formData.eventReception}
                    </p>
                  </div>
                </div>
              </section>

              {/* ==================== SCENE 8: চা-ওয়ালা (OLD DHAKA TEA STALL) ==================== */}
              <section className="dhk-scene-panel bg-[#f8eedc] pt-14 pb-36 px-4">
                <div className="w-full max-w-sm my-auto flex flex-col items-center">
                  <svg viewBox="0 0 320 220" className="w-full max-w-[310px] h-auto drop-shadow-md">
                    <path
                      d="M20,45 L300,45 L312,72 L8,72 Z"
                      fill="#c96b59"
                      stroke="#8c3224"
                      strokeWidth="2"
                    />
                    <path
                      d="M20,45 L300,45 L285,20 L35,20 Z"
                      fill="#e5a96c"
                      stroke="#8c3224"
                      strokeWidth="2"
                    />
                    <rect
                      x="95"
                      y="10"
                      width="130"
                      height="30"
                      rx="6"
                      fill="#fff8ee"
                      stroke="#8c3224"
                      strokeWidth="2"
                    />
                    <text
                      x="160"
                      y="31"
                      textAnchor="middle"
                      fontFamily="Galada, cursive"
                      fontSize="19"
                      fill="#b84a39"
                    >
                      চা-ওয়ালা
                    </text>

                    <rect
                      x="26"
                      y="72"
                      width="268"
                      height="135"
                      fill="#f3d6b3"
                      stroke="#8c3224"
                      strokeWidth="2"
                    />

                    <ellipse
                      cx="75"
                      cy="128"
                      rx="22"
                      ry="26"
                      fill="#d97706"
                      stroke="#8c3224"
                      strokeWidth="2"
                    />
                    <rect
                      x="65"
                      y="96"
                      width="20"
                      height="10"
                      rx="3"
                      fill="#f59e0b"
                      stroke="#8c3224"
                      strokeWidth="1.5"
                    />
                    <path
                      className="dhk-steam-1"
                      d="M70,90 Q66,80 72,72"
                      stroke="#ffffff"
                      strokeWidth="2.5"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <path
                      className="dhk-steam-2"
                      d="M80,90 Q84,80 78,72"
                      stroke="#ffffff"
                      strokeWidth="2.5"
                      fill="none"
                      strokeLinecap="round"
                    />

                    <circle
                      cx="195"
                      cy="105"
                      r="18"
                      fill="#eab38f"
                      stroke="#8c3224"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M177,100 Q195,82 213,100 Z"
                      fill="#fffaf0"
                      stroke="#8c3224"
                      strokeWidth="1.5"
                    />
                    <circle cx="189" cy="104" r="2" fill="#3b231e" />
                    <circle cx="201" cy="104" r="2" fill="#3b231e" />
                    <path
                      d="M188,111 Q195,118 202,111"
                      stroke="#8c3224"
                      strokeWidth="2"
                      fill="none"
                    />
                    <path
                      d="M165,152 Q195,122 225,152 Z"
                      fill="#fff8ee"
                      stroke="#8c3224"
                      strokeWidth="1.5"
                    />
                    <rect x="152" y="128" width="14" height="16" rx="2" fill="#b84a39" />
                    <path
                      className="dhk-steam-3"
                      d="M159,124 Q155,114 161,106"
                      stroke="#ffffff"
                      strokeWidth="2"
                      fill="none"
                    />

                    <rect
                      x="18"
                      y="150"
                      width="284"
                      height="58"
                      rx="4"
                      fill="#c47a49"
                      stroke="#8c3224"
                      strokeWidth="2"
                    />
                    <rect x="30" y="160" width="260" height="38" rx="3" fill="#de9c6b" />
                  </svg>

                  <div className="bg-[#fffaf0] border-2 border-[#d97706] rounded-2xl px-4 py-3 text-center shadow-md -mt-2 max-w-xs">
                    <p
                      className="text-xs sm:text-sm font-bold text-[#7c2d12]"
                      style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                    >
                      {formData.teaNote}
                    </p>
                  </div>
                </div>
              </section>

              {/* ==================== SCENE 9: ফটো স্টুডিও (GALLERY + CHECKOUT) ==================== */}
              <section className="dhk-scene-panel bg-[#f6e6d4] pt-16 pb-36 px-4">
                <div className="w-full max-w-sm my-auto space-y-3">
                  <div>
                    <div className="bg-[#c96b59] border-2 border-[#8c3224] rounded-t-2xl py-2 px-4 text-center shadow">
                      <h2
                        className="text-2xl sm:text-3xl text-amber-50"
                        style={{ fontFamily: "'Galada', cursive" }}
                      >
                        ফটো স্টুডিও — আমাদের ছবি
                      </h2>
                    </div>

                    <div className="bg-[#fff9ef] border-x-2 border-b-2 border-[#c47a49] rounded-b-2xl p-4 shadow-lg">
                      <div className="grid grid-cols-3 gap-2.5 items-center">
                        {/* Photo 1 */}
                        <div className="bg-white p-1.5 pb-4 rounded shadow border border-amber-200 -rotate-2">
                          <div className="w-full aspect-square bg-[#fdecd2] rounded overflow-hidden flex items-center justify-center">
                            {uploadedPhotos[0] ? (
                              <img
                                src={uploadedPhotos[0]}
                                alt="Couple Photo 1"
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <svg viewBox="0 0 100 100" className="w-full h-full">
                                <rect width="100" height="100" fill="#fde6c4" />
                                <circle cx="38" cy="42" r="11" fill="#eab38f" />
                                <circle cx="62" cy="45" r="10" fill="#f3c19d" />
                                <path d="M24,85 Q38,55 52,85 Z" fill="#fffaf0" />
                                <path d="M48,85 Q62,56 76,85 Z" fill="#b84a39" />
                                <text x="50" y="20" textAnchor="middle" fontSize="12" fill="#b84a39">
                                  ❤️
                                </text>
                              </svg>
                            )}
                          </div>
                        </div>

                        {/* Photo 2 (Center Larger) */}
                        <div className="bg-white p-1.5 pb-4 rounded shadow-md border border-amber-300 scale-105 z-10">
                          <div className="w-full aspect-square bg-[#fbd5c8] rounded overflow-hidden flex items-center justify-center">
                            {uploadedPhotos[1] ? (
                              <img
                                src={uploadedPhotos[1]}
                                alt="Couple Photo 2"
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <svg viewBox="0 0 100 100" className="w-full h-full">
                                <rect width="100" height="100" fill="#fad2c3" />
                                <circle cx="40" cy="40" r="11" fill="#eab38f" />
                                <circle cx="62" cy="43" r="10" fill="#f3c19d" />
                                <path d="M25,85 Q40,54 54,85 Z" fill="#d97706" />
                                <path d="M47,85 Q62,55 77,85 Z" fill="#9e3626" />
                                <text x="50" y="20" textAnchor="middle" fontSize="12" fill="#9e3626">
                                  ✨
                                </text>
                              </svg>
                            )}
                          </div>
                        </div>

                        {/* Photo 3 */}
                        <div className="bg-white p-1.5 pb-4 rounded shadow border border-amber-200 rotate-2">
                          <div className="w-full aspect-square bg-[#e2ece4] rounded overflow-hidden flex items-center justify-center">
                            {uploadedPhotos[2] ? (
                              <img
                                src={uploadedPhotos[2]}
                                alt="Couple Photo 3"
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <svg viewBox="0 0 100 100" className="w-full h-full">
                                <rect width="100" height="100" fill="#dfece2" />
                                <circle cx="38" cy="42" r="11" fill="#eab38f" />
                                <circle cx="62" cy="45" r="10" fill="#f3c19d" />
                                <path d="M24,85 Q38,55 52,85 Z" fill="#2e7d32" />
                                <path d="M48,85 Q62,56 76,85 Z" fill="#f59e0b" />
                                <text x="50" y="20" textAnchor="middle" fontSize="12" fill="#2e7d32">
                                  🌼
                                </text>
                              </svg>
                            )}
                          </div>
                        </div>
                      </div>
                      <p className="text-center text-xs text-[#8c5848] mt-3 font-medium">
                        স্মৃতির ফ্রেমে আমাদের কিছু সুন্দর মুহূর্ত
                      </p>
                    </div>
                  </div>

                  {/* Final Payment CTA on Last Scene (No link before payment) */}
                  <button
                    type="button"
                    onClick={() => setView('checkout')}
                    className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-[#e2136e] to-[#be185d] hover:from-[#c8105f] hover:to-[#9d174d] text-white font-extrabold text-xs sm:text-sm shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>💳</span>
                    <span>পেমেন্ট করে ফাইনাল লিংক নিন (৳৯৯)</span>
                  </button>
                </div>
              </section>
            </div>

            {/* ================================================================= */}
            {/* FIXED FOREGROUND HERO: COUPLE RIDING BICYCLE ON BRICK STREET      */}
            {/* ================================================================= */}
            <div className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none flex flex-col items-center">
              {/* Couple on Vintage Bicycle SVG */}
              <div className="dhk-bobbing -mb-3 z-20 drop-shadow-md">
                <svg viewBox="0 0 240 165" className="w-56 sm:w-64 h-auto">
                  {/* Rear Wheel */}
                  <g transform="translate(65, 125)">
                    <circle cx="0" cy="0" r="28" fill="none" stroke="#3b231e" strokeWidth="3.5" />
                    <circle cx="0" cy="0" r="24" fill="none" stroke="#9ca3af" strokeWidth="1.5" />
                    <g
                      stroke="#6b7280"
                      strokeWidth="1.2"
                      transform={`rotate(${wheelAngle})`}
                    >
                      <line x1="-24" y1="0" x2="24" y2="0" />
                      <line x1="0" y1="-24" x2="0" y2="24" />
                      <line x1="-17" y1="-17" x2="17" y2="17" />
                      <line x1="-17" y1="17" x2="17" y2="-17" />
                    </g>
                    <circle cx="0" cy="0" r="4" fill="#b84a39" />
                  </g>

                  {/* Front Wheel */}
                  <g transform="translate(178, 125)">
                    <circle cx="0" cy="0" r="28" fill="none" stroke="#3b231e" strokeWidth="3.5" />
                    <circle cx="0" cy="0" r="24" fill="none" stroke="#9ca3af" strokeWidth="1.5" />
                    <g
                      stroke="#6b7280"
                      strokeWidth="1.2"
                      transform={`rotate(${wheelAngle})`}
                    >
                      <line x1="-24" y1="0" x2="24" y2="0" />
                      <line x1="0" y1="-24" x2="0" y2="24" />
                      <line x1="-17" y1="-17" x2="17" y2="17" />
                      <line x1="-17" y1="17" x2="17" y2="-17" />
                    </g>
                    <circle cx="0" cy="0" r="4" fill="#b84a39" />
                  </g>

                  {/* Bicycle Frame */}
                  <g
                    stroke="#292524"
                    strokeWidth="3.5"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="42" y1="92" x2="88" y2="92" stroke="#78350f" strokeWidth="4" />
                    <line x1="50" y1="92" x2="65" y2="125" />
                    <polyline points="65,125 95,88 155,88 115,125 65,125" />
                    <line x1="95" y1="88" x2="115" y2="125" />
                    <line x1="152" y1="74" x2="178" y2="125" />
                    <path d="M144,72 Q154,68 162,74" stroke="#44403c" strokeWidth="3.5" />
                  </g>

                  {/* Front Marigold Basket */}
                  <path
                    d="M168,84 L188,84 L184,102 L172,102 Z"
                    fill="#d97706"
                    stroke="#78350f"
                    strokeWidth="1.5"
                  />
                  <circle cx="174" cy="82" r="4" fill="#fbbf24" />
                  <circle cx="182" cy="82" r="4" fill="#f59e0b" />
                  <circle cx="178" cy="79" r="4" fill="#ef4444" />

                  {/* BRIDE */}
                  <g>
                    <path
                      className="dhk-flutter"
                      d="M52,60 Q24,58 10,76 Q18,86 30,82 Q42,78 56,74 Z"
                      fill="#991b1b"
                      stroke="#7f1d1d"
                      strokeWidth="1"
                    />
                    <path
                      className="dhk-flutter"
                      d="M12,76 Q22,82 32,79"
                      stroke="#fbbf24"
                      strokeWidth="2"
                      fill="none"
                    />
                    <circle cx="12" cy="79" r="1.5" fill="#fbbf24" />
                    <circle cx="19" cy="82" r="1.5" fill="#fbbf24" />
                    <circle cx="26" cy="81" r="1.5" fill="#fbbf24" />

                    <path
                      d="M53,55 Q68,51 79,63 L83,104 L47,104 Q46,82 53,55 Z"
                      fill="#b91c1c"
                      stroke="#7f1d1d"
                      strokeWidth="1.2"
                    />
                    <path d="M47,101 L83,101" stroke="#fbbf24" strokeWidth="2.6" />
                    <path d="M56,57 L74,94" stroke="#fbbf24" strokeWidth="2.2" />
                    <path d="M62,68 L78,96" stroke="#fcd34d" strokeWidth="1.2" opacity="0.85" />
                    <path d="M56,55 Q68,53 77,62" stroke="#fbbf24" strokeWidth="1.8" fill="none" />

                    <path
                      d="M55,39 Q46,46 50,58"
                      stroke="#1c1917"
                      strokeWidth="6.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <circle cx="54" cy="41" r="7.5" fill="#1c1917" />
                    <circle cx="49" cy="37" r="2.6" fill="#fbbf24" />
                    <circle cx="47" cy="41" r="2.8" fill="#f59e0b" />
                    <circle cx="49" cy="45" r="2.6" fill="#fbbf24" />
                    <circle cx="53" cy="47" r="2.4" fill="#ef4444" />

                    <circle cx="66" cy="42" r="10.2" fill="#f5c6a5" stroke="#c88a65" strokeWidth="0.8" />
                    <path d="M56,40 Q62,29 75,35 Q71,33 65,35 Q59,37 56,40 Z" fill="#1c1917" />
                    <circle cx="71" cy="34" r="1.5" fill="#fbbf24" />

                    <path d="M68,39 Q71,37.5 74,39" stroke="#3b231e" strokeWidth="1.1" fill="none" />
                    <path d="M69,42 Q71.5,40.5 74,42" stroke="#1c1917" strokeWidth="1.3" fill="none" />
                    <circle cx="73.5" cy="39.5" r="1.2" fill="#dc2626" />
                    <circle cx="75.2" cy="43.5" r="1.5" fill="none" stroke="#fbbf24" strokeWidth="1.1" />
                    <path
                      d="M69.5,46.5 Q72,48.8 74.5,46.2"
                      stroke="#9f1239"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                      fill="none"
                    />

                    <circle cx="61" cy="46" r="1.8" fill="#fbbf24" />
                    <path d="M59.5,48 L62.5,48 L61,52 Z" fill="#f59e0b" />
                    <path d="M62,51 Q67,55 73,51" stroke="#fbbf24" strokeWidth="1.6" fill="none" />

                    <path
                      d="M68,61 Q84,60 97,56"
                      stroke="#f5c6a5"
                      strokeWidth="4.2"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <line x1="89" y1="56.5" x2="90.5" y2="60" stroke="#fbbf24" strokeWidth="1.5" />
                    <line x1="92" y1="56" x2="93.5" y2="59.5" stroke="#ef4444" strokeWidth="1.5" />
                    <line x1="94.5" y1="55.5" x2="96" y2="59" stroke="#fbbf24" strokeWidth="1.5" />
                  </g>

                  {/* GROOM */}
                  <g>
                    <path
                      d="M104,88 L112,108 L115,124"
                      stroke="#f5f5f4"
                      strokeWidth="6"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path
                      d="M94,50 Q112,46 124,58 L122,92 L92,92 Z"
                      fill="#fffbeb"
                      stroke="#d6d3d1"
                      strokeWidth="1.2"
                    />
                    <path
                      className="dhk-flutter"
                      d="M96,52 Q76,55 68,66 Q82,68 100,60 Z"
                      fill="#dc2626"
                    />
                    <path
                      d="M104,52 L114,86"
                      stroke="#dc2626"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <circle cx="110" cy="36" r="10.5" fill="#eab38f" />
                    <path d="M100,34 Q110,20 121,33 Q114,28 100,34 Z" fill="#1c1917" />
                    <circle cx="115" cy="35" r="1.3" fill="#1c1917" />
                    <path d="M113,40 Q116,42 118,40" stroke="#7f1d1d" strokeWidth="1.3" fill="none" />
                    <path
                      d="M114,58 L136,68 L152,72"
                      stroke="#fffbeb"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <circle cx="152" cy="72" r="3" fill="#eab38f" />
                  </g>
                </svg>
              </div>

              {/* Terracotta Brick Street & Bottom Navigation Bar */}
              <div className="dhk-brick-road w-full h-24 sm:h-28 flex flex-col items-center justify-end pb-3 px-4 pointer-events-auto">
                <div className="bg-[#fffaf0]/95 backdrop-blur-sm border border-[#d9b38c] rounded-full px-3 py-1.5 shadow-lg flex items-center gap-3">
                  <button
                    type="button"
                    onClick={prevScene}
                    disabled={currentScene === 0}
                    className="w-8 h-8 rounded-full bg-[#f3dfc1] hover:bg-amber-200 text-[#8c3224] font-bold flex items-center justify-center disabled:opacity-40 transition active:scale-90 cursor-pointer disabled:cursor-default"
                  >
                    ‹
                  </button>

                  <div className="flex flex-col items-center">
                    <span className="text-[11px] font-bold text-[#8c3224]">
                      স্ক্রল বা সোয়াইপ করে এগিয়ে যান ({toBengaliDigits(currentScene + 1)} /{' '}
                      {toBengaliDigits(TOTAL_SCENES)})
                    </span>
                    <div className="flex gap-1 mt-1">
                      {Array.from({ length: TOTAL_SCENES }).map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          aria-label={`দৃশ্য ${i + 1}`}
                          onClick={() => goToScene(i)}
                          className={`h-1.5 rounded-full transition-all cursor-pointer ${
                            i === currentScene ? 'w-4 bg-[#b84a39]' : 'w-1.5 bg-[#d9b38c]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={nextScene}
                    disabled={currentScene === TOTAL_SCENES - 1}
                    className="w-8 h-8 rounded-full bg-[#b84a39] hover:bg-[#9e3626] text-amber-50 font-bold flex items-center justify-center disabled:opacity-40 transition active:scale-90 cursor-pointer disabled:cursor-default"
                  >
                    ›
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* STEP 3: bKash ৳99 CHECKOUT & WHATSAPP ORDER SENDER                    */}
      {/* ===================================================================== */}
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
                <span className="text-[24px]">🚲</span>
                <div className="text-[18px] font-extrabold text-[#1c191a]">
                  {formData.groomName} ও {formData.brideName} — Old Dhaka Wedding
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
                <li>✅ 9-scene Old Dhaka bicycle street invitation</li>
                <li>✅ Our story, Cha-Wala stall &amp; Photo Studio gallery</li>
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
                ২. টাকা পাঠানোর পর আপনার নম্বর এবং <strong>TxnID</strong> লিখে সাবমিট করলে সব তথ্য
                সরাসরি WhatsApp-এ চলে যাবে। পেমেন্ট যাচাইয়ের পর আপনার ফাইনাল লিংক দেওয়া হবে।
              </div>
            </div>

            {/* Checkout Inputs */}
            <div className="bg-white rounded-[22px] p-[18px] shadow-[0_8px_24px_rgba(28,25,26,0.06)] border border-[#faebf0] mb-3.5 space-y-3">
              <div>
                <label
                  htmlFor="dhk-sender-bkash"
                  className="block text-[13px] font-bold text-[#1c191a] mb-1.5"
                >
                  যে নম্বর থেকে টাকা পাঠিয়েছেন (Sender bKash)
                </label>
                <div className="flex gap-2">
                  <div className="bg-[#fff5f8] border-[1.5px] border-[#f0e1e6] rounded-[14px] py-3 px-3 font-extrabold text-[14px] text-[#1c191a] flex items-center whitespace-nowrap">
                    🇧🇩 +880
                  </div>
                  <input
                    id="dhk-sender-bkash"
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
                  htmlFor="dhk-txnid"
                  className="block text-[13px] font-bold text-[#1c191a] mb-1.5"
                >
                  বিকাশ Transaction ID (TxnID)
                </label>
                <input
                  id="dhk-txnid"
                  type="text"
                  value={txnId}
                  onChange={(e) => setTxnId(e.target.value.toUpperCase())}
                  placeholder="e.g. 9B74K8L2M1"
                  className="w-full border-[1.5px] border-[#f0e1e6] rounded-[14px] px-4 py-3 text-base font-semibold text-[#1c191a] bg-[#fffcfd] outline-none uppercase focus:border-[#e2136e]"
                />
              </div>

              <div>
                <label
                  htmlFor="dhk-cust-wa"
                  className="block text-[13px] font-bold text-[#1c191a] mb-1.5"
                >
                  ফাইনাল লিংক পাওয়ার জন্য আপনার WhatsApp নম্বর
                </label>
                <input
                  id="dhk-cust-wa"
                  type="tel"
                  value={customerWhatsapp}
                  onChange={(e) => setCustomerWhatsapp(e.target.value)}
                  placeholder="যেমন: 017XXXXXXXX"
                  className="w-full border-[1.5px] border-[#f0e1e6] rounded-[14px] px-4 py-3 text-sm font-semibold text-[#1c191a] bg-[#fffcfd] outline-none focus:border-[#e2136e]"
                />
              </div>

              <div>
                <label
                  htmlFor="dhk-cust-email"
                  className="block text-[13px] font-bold text-[#1c191a] mb-1.5"
                >
                  ইমেইল (ঐচ্ছিক)
                </label>
                <input
                  id="dhk-cust-email"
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
                  <strong>✅ TxnID ও পুরান ঢাকা নিমন্ত্রণের সব তথ্য প্রস্তুত হয়েছে!</strong>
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
