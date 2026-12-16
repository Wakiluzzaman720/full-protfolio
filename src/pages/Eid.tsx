import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { PageRoute } from '../types/routes';
import { unlockOccasionAudio, useOccasionMusic } from '../utils/occasionMusic';
import { copyFullOrderText, triggerWhatsAppSend } from '../utils/whatsappOrder';
import eidCardImg from '../assets/images/eid_gift_card_1797317550169.jpg';

interface EidProps {
  onNavigate: (page: PageRoute) => void;
  initialName?: string;
}

interface EidGiftData {
  recipientName: string;
  senderName: string;
  relation: string;
  eidType: 'ঈদ-উল-ফিতর' | 'ঈদ-উল-আযহা';
  letter: string;
  eidiAmount: string;
  eidiCondition: string;
}

const BKASH_NUMBER = '01799615706';
const RELATIONS = ['প্রিয়জন', 'বন্ধু', 'ভাই / বোন', 'পরিবার'];
const EIDI_PRESETS = ['৳৫০০ ঈদ সালামি', '৳১,০০০ ঈদ সালামি', '৳২,০০০ সালামি', 'কফি ও আইসক্রিম ট্রিট'];

const LETTER_SAMPLES = [
  'চাঁদ রাতের নরম আলোয় মনে পড়ে গেল তোমার হাসিটা। এই ঈদে তোমার প্রতিটি দিন ভরে উঠুক শান্তি, সুস্থতা আর অফুরন্ত আনন্দে। দূরে থাকলেও হৃদয়ের সবচেয়ে কাছের জায়গাটায় তুমিই থাকো। ঈদ মোবারক!',
  'এক মাস রোজার পর খুশির এই ঈদে তোমার জন্য রইলো অনেক দোয়া ও ভালোবাসা। সেমাই-পায়েসের মিষ্টির মতোই মধুর হোক তোমার সামনের প্রতিটি মুহূর্ত। আমার পক্ষ থেকে ছোট্ট একটা ঈদ সালামি অপেক্ষা করছে!',
];

const LANTERN_BLESSINGS = [
  { id: 0, label: 'সুস্থতা', wish: 'প্রতিটি সকাল শুরু হোক শান্তি ও সুস্থতায়' },
  { id: 1, label: 'হাসি', wish: 'মুখের হাসিটা যেন কখনোই ম্লান না হয়' },
  { id: 2, label: 'ভালোবাসা', wish: 'আপনজনদের মায়া আর দোয়া ঘিরে থাকুক সবসময়' },
];

const SCENE_TITLES = [
  '১ · চাঁদ দেখা',
  '২ · ঈদের ফানুস',
  '৩ · হৃদয়ের চিঠি',
  '৪ · সালামি খাম',
  '৫ · ঈদ মোবারক',
];

function createDefaultEidData(initialName: string): EidGiftData {
  return {
    recipientName: initialName.trim() || 'Nusrat',
    senderName: 'ওয়াকিল',
    relation: 'প্রিয়জন',
    eidType: 'ঈদ-উল-ফিতর',
    letter: LETTER_SAMPLES[0],
    eidiAmount: '৳১,০০০ ঈদ সালামি',
    eidiCondition: 'আগে মিষ্টি হাসি দিয়ে ঈদ মোবারক বলতে হবে!',
  };
}

export default function Eid({ onNavigate, initialName = 'Nusrat' }: EidProps) {
  const [formData, setFormData] = useState<EidGiftData>(() => createDefaultEidData(initialName));
  const [uploadedPhoto, setUploadedPhoto] = useState<string | null>(null);
  const [photoImgFailed, setPhotoImgFailed] = useState(false);

  const [view, setView] = useState<'form' | 'preview' | 'checkout'>('form');
  const [scene, setScene] = useState(0);
  const [musicEnabled, setMusicEnabled] = useState(false);

  // Interactive Scene states
  const [moonFound, setMoonFound] = useState(false);
  const [litLanterns, setLitLanterns] = useState<[boolean, boolean, boolean]>([false, false, false]);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [salamiClaimed, setSalamiClaimed] = useState(false);

  // Toast
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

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

  useOccasionMusic('eid', view === 'preview', musicEnabled);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const updateField = <K extends keyof EidGiftData>(key: K, value: EidGiftData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const resetPreviewInteractions = () => {
    setScene(0);
    setMoonFound(false);
    setLitLanterns([false, false, false]);
    setEnvelopeOpen(false);
    setSalamiClaimed(false);
  };

  const openPreview = () => {
    unlockOccasionAudio();
    resetPreviewInteractions();
    setView('preview');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = typeof ev.target?.result === 'string' ? ev.target.result : null;
      if (!result) return;
      setUploadedPhoto(result);
      setPhotoImgFailed(false);
      showToast('প্রিয় ছবিটি কার্ডে যুক্ত হয়েছে');
    };
    reader.readAsDataURL(file);
  };

  const toggleLantern = (idx: 0 | 1 | 2) => {
    setLitLanterns((prev) => {
      const next: [boolean, boolean, boolean] = [...prev] as [boolean, boolean, boolean];
      next[idx] = true;
      return next;
    });
  };

  const litCount = litLanterns.filter(Boolean).length;
  const activePhotoSrc = uploadedPhoto || eidCardImg;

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
      `🌙 *New Eid Mubarak & Salami Gift Order — ৳99*`,
      ``,
      `✨ *Recipient & Sender:*`,
      `• *To (প্রাপক):* ${formData.recipientName}`,
      `• *From (প্রেরক):* ${formData.senderName}`,
      `• *Relation:* ${formData.relation}`,
      `• *Occasion:* ${formData.eidType}`,
      ``,
      `💌 *Eid Wish / Letter:*`,
      formData.letter,
      ``,
      `🧧 *Eid Salami Voucher:*`,
      `• *Salami / Gift:* ${formData.eidiAmount}`,
      `• *Fun Condition:* ${formData.eidiCondition || 'নিঃশর্ত ভালোবাসা!'}`,
      `• *Photo Slot:* ${
        uploadedPhoto
          ? 'কাস্টম ছবি সিলেক্ট করা হয়েছে (অনুগ্রহ করে WhatsApp চ্যাটে ছবিটি পাঠিয়ে দিন)'
          : 'Default Eid art frame'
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
    showToast('WhatsApp-এ অর্ডারের সব তথ্য পাঠানো হচ্ছে');
  };

  return (
    <div
      className="min-h-screen bg-[#f7f4ec] text-[#172821] antialiased selection:bg-amber-200 selection:text-emerald-950"
      style={{ fontFamily: "'Hind Siliguri', sans-serif" }}
    >
      {/* Floating Toast */}
      {toastMsg && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] pointer-events-none">
          <div className="bg-[#09221a] text-amber-100 px-5 py-2.5 rounded-full shadow-2xl text-xs sm:text-sm font-semibold border border-amber-400/40 whitespace-nowrap">
            {toastMsg}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* VIEW 1: EID GIFT BUILDER FORM                                     */}
      {/* ================================================================= */}
      {view === 'form' && (
        <>
          {/* Clean 3-Zone Top Bar */}
          <header className="sticky top-0 z-30 bg-[#f7f4ec]/95 backdrop-blur-md border-b border-[#e3dccb]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="text-sm font-semibold text-[#172821] hover:text-[#0f5132] transition whitespace-nowrap shrink-0 min-h-[44px] flex items-center gap-1.5 cursor-pointer"
              >
                <span aria-hidden="true">←</span>
                <span>My Projects</span>
              </button>

              <span
                className="text-lg sm:text-xl text-[#0b3b29] whitespace-nowrap shrink-0"
                style={{ fontFamily: "'Galada', cursive" }}
              >
                চাঁদ রাত ও ঈদ গিফট
              </span>

              <button
                type="button"
                onClick={openPreview}
                className="px-4 py-2 rounded-xl bg-[#0b3b29] hover:bg-[#082c1f] text-amber-100 text-xs sm:text-sm font-semibold transition whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
              >
                প্রিভিউ দেখুন
              </button>
            </div>
          </header>

          <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
            {/* Hero Intro */}
            <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#e3dccb] pb-6">
              <div className="max-w-2xl">
                <p className="text-xs sm:text-sm font-medium text-[#7c5c19]">
                  {formData.eidType} · চাঁদ রাতের ইন্টারেক্টিভ উপহার · একবার পেমেন্ট ৳৯৯
                </p>
                <h1
                  className="text-3xl sm:text-5xl text-[#0b3b29] mt-2 leading-tight"
                  style={{ fontFamily: "'Galada', cursive" }}
                >
                  প্রিয়জনের জন্য সাজান নিজের মতো ঈদ ও সালামি কার্ড
                </h1>
              </div>
              <button
                type="button"
                onClick={() => {
                  setFormData(createDefaultEidData(initialName));
                  showToast('ডেমো তথ্য লোড করা হয়েছে');
                }}
                className="self-start md:self-auto px-4 py-2.5 rounded-xl bg-white hover:bg-amber-50 border border-[#d9ceb5] text-[#172821] text-xs sm:text-sm font-semibold transition whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer"
              >
                ডেমো তথ্য দিয়ে দেখুন
              </button>
            </div>

            {/* 2-Column Desktop Grid: Form (Left) + Live Concept Preview (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Form Column */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  openPreview();
                }}
                className="lg:col-span-7 space-y-6"
              >
                {/* Section 1: Who & Occasion */}
                <section className="bg-white rounded-2xl border border-[#e3dccb] p-5 sm:p-6 space-y-5">
                  <div>
                    <h2
                      className="text-xl font-bold text-[#0b3b29]"
                      style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                    >
                      ০১. পরিচিতি ও উপলক্ষ
                    </h2>
                    <p className="text-xs text-[#5d6c65] mt-0.5">
                      প্রাপকের নাম কার্ডের চাঁদ রাতের আকাশ ও সালামির খামে সরাসরি ভেসে উঠবে
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="eid-to" className="block text-sm font-semibold mb-1.5">
                        যাকে পাঠাবেন (নাম) *
                      </label>
                      <input
                        id="eid-to"
                        type="text"
                        required
                        maxLength={24}
                        value={formData.recipientName}
                        onChange={(e) => updateField('recipientName', e.target.value)}
                        placeholder="যেমন: নুসরাত"
                        className="w-full rounded-xl border border-[#d6ccb7] bg-[#fcfbf7] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0b3b29]"
                      />
                    </div>
                    <div>
                      <label htmlFor="eid-from" className="block text-sm font-semibold mb-1.5">
                        আপনার নাম *
                      </label>
                      <input
                        id="eid-from"
                        type="text"
                        required
                        maxLength={24}
                        value={formData.senderName}
                        onChange={(e) => updateField('senderName', e.target.value)}
                        placeholder="যেমন: ওয়াকিল"
                        className="w-full rounded-xl border border-[#d6ccb7] bg-[#fcfbf7] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0b3b29]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <span className="block text-sm font-semibold mb-1.5">ঈদের উপলক্ষ</span>
                      <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#f3efe5] rounded-xl">
                        {(['ঈদ-উল-ফিতর', 'ঈদ-উল-আযহা'] as const).map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => updateField('eidType', type)}
                            className={`py-2 px-2 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap min-h-[40px] ${
                              formData.eidType === type
                                ? 'bg-[#0b3b29] text-amber-100 shadow-xs'
                                : 'text-[#42544b] hover:text-[#172821]'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="block text-sm font-semibold mb-1.5">সম্পর্ক</span>
                      <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#f3efe5] rounded-xl">
                        {RELATIONS.map((rel) => (
                          <button
                            key={rel}
                            type="button"
                            onClick={() => updateField('relation', rel)}
                            className={`py-1.5 px-2 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap min-h-[36px] ${
                              formData.relation === rel
                                ? 'bg-white text-[#0b3b29] shadow-xs'
                                : 'text-[#52635b] hover:text-[#172821]'
                            }`}
                          >
                            {rel}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>

                {/* Section 2: Eid Letter & Photo */}
                <section className="bg-white rounded-2xl border border-[#e3dccb] p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2
                        className="text-xl font-bold text-[#0b3b29]"
                        style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                      >
                        ০২. চাঁদ রাতের চিঠি ও ছবি
                      </h2>
                      <p className="text-xs text-[#5d6c65] mt-0.5">
                        নিজের কথা লিখুন অথবা নিচের নমুনা থেকে বেছে নিন
                      </p>
                    </div>
                    <div className="flex gap-2">
                      {LETTER_SAMPLES.map((sample, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => updateField('letter', sample)}
                          className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#f3efe5] hover:bg-amber-100 text-[#172821] transition cursor-pointer min-h-[36px] whitespace-nowrap"
                        >
                          নমুনা {idx + 1}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="eid-letter" className="block text-sm font-semibold mb-1.5">
                      ঈদের শুভেচ্ছা বার্তা *
                    </label>
                    <textarea
                      id="eid-letter"
                      rows={4}
                      required
                      value={formData.letter}
                      onChange={(e) => updateField('letter', e.target.value)}
                      placeholder="আপনার ঈদের ভালোবাসা ও দোয়া লিখুন..."
                      className="w-full rounded-xl border border-[#d6ccb7] bg-[#fcfbf7] px-3.5 py-2.5 text-sm leading-relaxed focus:outline-none focus:border-[#0b3b29]"
                    />
                  </div>

                  <div>
                    <span className="block text-sm font-semibold mb-1.5">
                      একটি প্রিয় ছবি (ঐচ্ছিক)
                    </span>
                    <div className="flex flex-wrap items-center gap-4">
                      <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-[#b9ab8d] bg-[#fcfbf7] hover:bg-amber-50 text-xs sm:text-sm font-semibold text-[#0b3b29] transition min-h-[44px]">
                        <span>{uploadedPhoto ? 'অন্য ছবি বদলান' : 'গ্যালারি থেকে ছবি নিন'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handlePhotoChange}
                        />
                      </label>
                      {uploadedPhoto && (
                        <button
                          type="button"
                          onClick={() => {
                            setUploadedPhoto(null);
                            setPhotoImgFailed(false);
                          }}
                          className="text-xs font-semibold text-rose-700 hover:underline cursor-pointer min-h-[40px]"
                        >
                          ছবি সরান
                        </button>
                      )}
                    </div>
                  </div>
                </section>

                {/* Section 3: Eid Salami Voucher */}
                <section className="bg-white rounded-2xl border border-[#e3dccb] p-5 sm:p-6 space-y-4">
                  <div>
                    <h2
                      className="text-xl font-bold text-[#0b3b29]"
                      style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                    >
                      ০৩. গোপন ঈদ সালামির খাম
                    </h2>
                    <p className="text-xs text-[#5d6c65] mt-0.5">
                      প্রাপক খামটি খুললেই এই সালামি বা ট্রিট ভাউচারটি ভেসে উঠবে
                    </p>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-[#5d6c65] mb-2">
                      দ্রুত বাছাই করুন
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {EIDI_PRESETS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => updateField('eidiAmount', preset)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer min-h-[36px] whitespace-nowrap ${
                            formData.eidiAmount === preset
                              ? 'bg-[#b45309] text-white'
                              : 'bg-[#f3efe5] hover:bg-amber-100 text-[#172821]'
                          }`}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="eid-salami" className="block text-sm font-semibold mb-1.5">
                        সালামির পরিমাণ বা উপহার *
                      </label>
                      <input
                        id="eid-salami"
                        type="text"
                        required
                        value={formData.eidiAmount}
                        onChange={(e) => updateField('eidiAmount', e.target.value)}
                        placeholder="যেমন: ৳৫০০ ঈদ সালামি"
                        className="w-full rounded-xl border border-[#d6ccb7] bg-[#fcfbf7] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0b3b29]"
                      />
                    </div>
                    <div>
                      <label htmlFor="eid-condition" className="block text-sm font-semibold mb-1.5">
                        মজার শর্ত (ঐচ্ছিক)
                      </label>
                      <input
                        id="eid-condition"
                        type="text"
                        value={formData.eidiCondition}
                        onChange={(e) => updateField('eidiCondition', e.target.value)}
                        placeholder="যেমন: আগে বড়দের সালাম করতে হবে!"
                        className="w-full rounded-xl border border-[#d6ccb7] bg-[#fcfbf7] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0b3b29]"
                      />
                    </div>
                  </div>
                </section>

                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-2xl bg-[#0b3b29] hover:bg-[#082a1d] text-amber-100 font-bold text-base sm:text-lg shadow-lg transition flex items-center justify-center gap-2 cursor-pointer min-h-[52px]"
                >
                  <span>চাঁদ রাতের কার্ড প্রিভিউ দেখুন</span>
                  <span aria-hidden="true">→</span>
                </button>
              </form>

              {/* Desktop Live Preview Overview Column */}
              <aside className="lg:col-span-5 lg:sticky lg:top-20 space-y-5">
                <div className="eid-night-canvas rounded-3xl p-6 text-amber-50 border border-amber-400/25 shadow-xl">
                  <div className="flex items-center justify-between text-xs text-amber-200/80 mb-5">
                    <span>{formData.eidType}</span>
                    <span>৫টি ধাপ · ৳৯৯</span>
                  </div>

                  {/* Mini Crescent Illustration */}
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-20 h-24 rounded-2xl overflow-hidden border border-amber-300/35 bg-[#0e3226] shrink-0 flex items-center justify-center">
                      {!photoImgFailed ? (
                        <img
                          src={activePhotoSrc}
                          alt="Eid gift preview frame"
                          referrerPolicy="no-referrer"
                          onError={() => setPhotoImgFailed(true)}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <svg viewBox="0 0 64 64" className="w-10 h-10 text-amber-300">
                          <path
                            d="M40 14A18 18 0 1 0 50 44A14 14 0 1 1 40 14Z"
                            fill="currentColor"
                          />
                        </svg>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-amber-300/90">প্রাপক ({formData.relation})</p>
                      <h3
                        className="text-3xl text-amber-100 truncate mt-0.5"
                        style={{ fontFamily: "'Galada', cursive" }}
                      >
                        {formData.recipientName || 'Nusrat'}
                      </h3>
                      <p className="text-xs text-emerald-200/80 mt-1 truncate">
                        পাঠাচ্ছেন: {formData.senderName || 'ওয়াকিল'}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-amber-400/20 pt-4 space-y-2.5 text-xs text-emerald-100/90">
                    <div className="flex justify-between gap-2">
                      <span className="text-amber-200/75">গোপন সালামি</span>
                      <span className="font-bold text-amber-200 text-right">{formData.eidiAmount}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-amber-200/75">ইন্টারেক্টিভ অভিজ্ঞতা</span>
                      <span className="font-semibold text-right">চাঁদ দেখা · ফানুস · সালামি খাম</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={openPreview}
                    className="mt-5 w-full py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#082219] font-bold text-sm transition cursor-pointer min-h-[44px]"
                  >
                    ইন্টারেক্টিভ প্রিভিউ চালান
                  </button>
                </div>

                <div className="bg-white rounded-2xl border border-[#e3dccb] p-5 text-xs sm:text-sm text-[#4a5c53] space-y-2">
                  <p className="font-bold text-[#0b3b29]">কার্ডে যা যা থাকছে</p>
                  <p>১. আকাশ থেকে চাঁদ খুঁজে বের করা ও ঈদের ফানুস জ্বালানো</p>
                  <p>২. সেমাই-চাঁদের নকশায় ছবি ও হৃদয়ের চিঠি</p>
                  <p>৩. খাম খুলে সালামি ভাউচার ক্লেইম ও স্ট্যাম্প সিল</p>
                </div>
              </aside>
            </div>
          </main>
        </>
      )}

      {/* ================================================================= */}
      {/* VIEW 2: INTERACTIVE 5-SCENE EID EXPERIENCE (NO LINK BEFORE PAY)   */}
      {/* ================================================================= */}
      {view === 'preview' && (
        <div className="eid-night-canvas min-h-screen text-amber-50 flex flex-col justify-between relative overflow-hidden">
          {/* Ambient Stars */}
          <svg
            viewBox="0 0 800 320"
            className="absolute top-0 left-0 right-0 w-full h-72 pointer-events-none opacity-65"
            preserveAspectRatio="none"
          >
            <circle cx="90" cy="52" r="2" fill="#fde68a" className="eid-star" />
            <circle cx="210" cy="95" r="1.5" fill="#fef3c7" className="eid-star" />
            <circle cx="340" cy="40" r="2.2" fill="#fcd34d" className="eid-star" />
            <circle cx="495" cy="78" r="1.8" fill="#fef3c7" className="eid-star" />
            <circle cx="620" cy="48" r="2" fill="#fde68a" className="eid-star" />
            <circle cx="725" cy="105" r="1.6" fill="#fcd34d" className="eid-star" />
          </svg>

          {/* Compact Top Bar (<= 15% mobile height) */}
          <header className="sticky top-0 z-30 bg-[#071c15]/85 backdrop-blur-md border-b border-amber-400/15">
            <div className="max-w-4xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setView('form')}
                className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-amber-100 text-xs font-semibold transition min-h-[40px] whitespace-nowrap cursor-pointer"
              >
                ← তথ্য এডিট
              </button>

              <span className="text-xs font-medium text-amber-200/90 truncate">
                {SCENE_TITLES[scene]}
              </span>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-label="আবহ সংগীত"
                  onClick={() => {
                    unlockOccasionAudio();
                    setMusicEnabled((prev) => {
                      const next = !prev;
                      showToast(next ? 'ঈদের আবহ সংগীত চালু হয়েছে' : 'আবহ সংগীত বন্ধ করা হয়েছে');
                      return next;
                    });
                  }}
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-amber-200 flex items-center justify-center text-sm font-bold transition cursor-pointer"
                >
                  {musicEnabled ? '🔊' : '🔇'}
                </button>
                <button
                  type="button"
                  onClick={() => setView('checkout')}
                  className="px-3.5 py-2 rounded-xl bg-[#e2136e] hover:bg-[#c8105f] text-white text-xs font-bold transition min-h-[40px] whitespace-nowrap cursor-pointer"
                >
                  পেমেন্ট (৳99)
                </button>
              </div>
            </div>
          </header>

          {/* Main Interactive Stage */}
          <main className="flex-1 flex items-center justify-center px-4 py-6 sm:py-10 relative z-10">
            <div className="w-full max-w-xl mx-auto">
              {/* -------- SCENE 0: SPOT THE EID CRESCENT -------- */}
              {scene === 0 && (
                <div className="bg-[#0d2e23]/90 border border-amber-400/25 rounded-3xl p-6 sm:p-8 text-center shadow-2xl space-y-6">
                  <div>
                    <p className="text-xs font-medium text-amber-300">
                      {formData.eidType} · {formData.relation} {formData.recipientName}-এর জন্য
                    </p>
                    <h2
                      className="text-3xl sm:text-5xl text-amber-100 mt-2"
                      style={{ fontFamily: "'Galada', cursive" }}
                    >
                      {moonFound ? `ঈদ মোবারক, ${formData.recipientName}!` : 'চাঁদ রাতের আকাশে কী লুকিয়ে আছে?'}
                    </h2>
                  </div>

                  {/* Interactive Sky Box */}
                  <button
                    type="button"
                    onClick={() => {
                      unlockOccasionAudio();
                      setMoonFound(true);
                    }}
                    className="w-full h-56 rounded-2xl bg-[#071c15] border border-amber-400/25 relative overflow-hidden flex flex-col items-center justify-center cursor-pointer group transition hover:border-amber-300/60"
                  >
                    {/* Glowing Crescent SVG */}
                    <div
                      className={`transition-all duration-700 ${
                        moonFound ? 'scale-110 opacity-100 eid-float' : 'scale-90 opacity-65 group-hover:scale-100'
                      }`}
                    >
                      <svg viewBox="0 0 140 120" className="w-32 h-28">
                        <defs>
                          <radialGradient id="eidMoonGlow" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="#fde68a" stopOpacity={moonFound ? '0.45' : '0.15'} />
                            <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
                          </radialGradient>
                        </defs>
                        <circle cx="70" cy="56" r="52" fill="url(#eidMoonGlow)" />
                        <path
                          d="M78,22 A30,30 0 1,0 96,76 A23,23 0 1,1 78,22 Z"
                          fill="#fbbf24"
                          stroke="#fef3c7"
                          strokeWidth="1.5"
                        />
                        {moonFound && (
                          <g fill="#fef08a">
                            <circle cx="96" cy="42" r="3" />
                            <circle cx="34" cy="36" r="2" />
                            <circle cx="108" cy="70" r="2" />
                          </g>
                        )}
                      </svg>
                    </div>

                    {/* Parting Cloud */}
                    <div
                      className={`absolute inset-x-0 bottom-4 px-4 transition-all duration-700 ${
                        moonFound ? 'translate-y-4 opacity-0 pointer-events-none' : 'opacity-95'
                      }`}
                    >
                      <span className="inline-block px-4 py-2 rounded-xl bg-amber-400 text-[#071c15] text-xs sm:text-sm font-bold shadow-lg">
                        আকাশের বাঁকা চাঁদটিতে ট্যাপ করুন
                      </span>
                    </div>

                    {moonFound && (
                      <p className="text-xs sm:text-sm font-semibold text-amber-200 mt-1">
                        চাঁদ দেখা গেছে! {formData.senderName}-এর পক্ষ থেকে একরাশ ঈদের ভালোবাসা
                      </p>
                    )}
                  </button>

                  {moonFound && (
                    <button
                      type="button"
                      onClick={() => setScene(1)}
                      className="w-full py-3.5 px-6 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#071c15] font-bold text-sm sm:text-base transition cursor-pointer min-h-[48px]"
                    >
                      পরের ধাপে চলুন →
                    </button>
                  )}
                </div>
              )}

              {/* -------- SCENE 1: LIGHT 3 HANGING LANTERNS -------- */}
              {scene === 1 && (
                <div className="bg-[#0d2e23]/90 border border-amber-400/25 rounded-3xl p-6 sm:p-8 text-center shadow-2xl space-y-6">
                  <div>
                    <p className="text-xs font-medium text-amber-300">
                      আলো জ্বালানো · {litCount} / ৩ টি প্রদীপ প্রজ্বলিত
                    </p>
                    <h2
                      className="text-3xl sm:text-4xl text-amber-100 mt-2"
                      style={{ fontFamily: "'Galada', cursive" }}
                    >
                      তিনটি ঈদ ফানুস জ্বালান
                    </h2>
                    <p className="text-xs sm:text-sm text-emerald-100/80 mt-1">
                      প্রতিটি ফানুসে ট্যাপ করে আপনার জন্য রাখা দোয়াগুলো দেখে নিন
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-2">
                    {LANTERN_BLESSINGS.map((item, idx) => {
                      const isLit = litLanterns[idx];
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleLantern(idx as 0 | 1 | 2)}
                          className={`p-3 sm:p-4 rounded-2xl border transition flex flex-col items-center justify-between cursor-pointer min-h-[175px] ${
                            isLit
                              ? 'bg-amber-400/15 border-amber-300 shadow-[0_0_24px_rgba(251,191,36,0.22)]'
                              : 'bg-[#071c15] border-amber-400/20 hover:border-amber-300/50'
                          }`}
                        >
                          <svg
                            viewBox="0 0 64 88"
                            className={`w-14 h-20 ${isLit ? 'eid-lantern-sway' : ''}`}
                          >
                            <line x1="32" y1="0" x2="32" y2="16" stroke="#d97706" strokeWidth="2" />
                            <path d="M22,18 L42,18 L38,26 L26,26 Z" fill="#b45309" />
                            <path
                              d="M24,26 L40,26 L46,54 L32,68 L18,54 Z"
                              fill={isLit ? '#fbbf24' : '#1f3d32'}
                              stroke="#f59e0b"
                              strokeWidth="2"
                            />
                            {isLit && <circle cx="32" cy="45" r="7" fill="#fffbeb" />}
                            <line x1="32" y1="68" x2="32" y2="80" stroke="#d97706" strokeWidth="2" />
                          </svg>

                          <div className="mt-2">
                            <div className="text-sm font-bold text-amber-200">{item.label}</div>
                            <div className="text-[11px] text-emerald-100/85 mt-1 leading-snug">
                              {isLit ? item.wish : 'ট্যাপ করে জ্বালান'}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setScene(2)}
                    disabled={litCount < 3}
                    className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm sm:text-base transition min-h-[48px] ${
                      litCount === 3
                        ? 'bg-amber-400 hover:bg-amber-300 text-[#071c15] cursor-pointer'
                        : 'bg-white/10 text-amber-100/50 cursor-not-allowed'
                    }`}
                  >
                    {litCount === 3 ? 'ঈদের চিঠি খুলুন →' : `আরও ${3 - litCount}টি ফানুস জ্বালান`}
                  </button>
                </div>
              )}

              {/* -------- SCENE 2: PARCHMENT LETTER & PHOTO -------- */}
              {scene === 2 && (
                <div className="bg-[#fffcf5] text-[#241c13] border-2 border-amber-500/60 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-5">
                  <div className="flex items-center justify-between border-b border-[#ebe1cd] pb-3">
                    <div>
                      <p className="text-xs font-semibold text-[#9a6714]">
                        {formData.eidType} · প্রিয় {formData.recipientName}
                      </p>
                      <h2
                        className="text-2xl sm:text-3xl text-[#0b3b29] mt-0.5"
                        style={{ fontFamily: "'Galada', cursive" }}
                      >
                        আপনার জন্য ঈদের চিঠি
                      </h2>
                    </div>
                    <svg viewBox="0 0 48 48" className="w-10 h-10 text-amber-600 shrink-0">
                      <path
                        d="M28 10A14 14 0 1 0 38 32A11 11 0 1 1 28 10Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                    <div className="sm:col-span-5">
                      <div className="rounded-2xl overflow-hidden border border-[#dfd3bc] bg-[#f4ebd9] aspect-[3/4] flex items-center justify-center">
                        {!photoImgFailed ? (
                          <img
                            src={activePhotoSrc}
                            alt={`${formData.recipientName} Eid Memory`}
                            referrerPolicy="no-referrer"
                            onError={() => setPhotoImgFailed(true)}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <svg viewBox="0 0 100 100" className="w-20 h-20 text-amber-700">
                            <path
                              d="M60 22A24 24 0 1 0 76 66A19 19 0 1 1 60 22Z"
                              fill="currentColor"
                            />
                          </svg>
                        )}
                      </div>
                    </div>

                    <div className="sm:col-span-7 space-y-3">
                      <p
                        className="text-sm sm:text-base leading-relaxed text-[#362b1e] whitespace-pre-line"
                        style={{ fontFamily: "'Noto Serif Bengali', serif" }}
                      >
                        {formData.letter}
                      </p>
                      <div className="pt-2 border-t border-[#ebe1cd]">
                        <p className="text-xs text-[#7c6e58]">স্নেহ ও ভালোবাসাসহ,</p>
                        <p
                          className="text-2xl text-[#0b3b29] mt-0.5"
                          style={{ fontFamily: "'Galada', cursive" }}
                        >
                          {formData.senderName}
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setScene(3)}
                    className="w-full py-3.5 px-6 rounded-xl bg-[#0b3b29] hover:bg-[#082c1f] text-amber-100 font-bold text-sm sm:text-base transition cursor-pointer min-h-[48px]"
                  >
                    গোপন সালামির খাম দেখুন →
                  </button>
                </div>
              )}

              {/* -------- SCENE 3: INTERACTIVE SALAMI ENVELOPE -------- */}
              {scene === 3 && (
                <div className="bg-[#0d2e23]/90 border border-amber-400/25 rounded-3xl p-6 sm:p-8 text-center shadow-2xl space-y-6">
                  <div>
                    <p className="text-xs font-medium text-amber-300">বিশেষ ঈদ উপহার</p>
                    <h2
                      className="text-3xl sm:text-4xl text-amber-100 mt-1"
                      style={{ fontFamily: "'Galada', cursive" }}
                    >
                      ঈদ সালামির খাম
                    </h2>
                  </div>

                  {!envelopeOpen ? (
                    <button
                      type="button"
                      onClick={() => setEnvelopeOpen(true)}
                      className="w-full max-w-sm mx-auto rounded-2xl bg-gradient-to-br from-[#9f1239] to-[#7f1d1d] border-2 border-amber-300/70 p-8 shadow-2xl cursor-pointer transition hover:scale-[1.02] active:scale-[0.99] flex flex-col items-center gap-3"
                    >
                      <div className="w-16 h-16 rounded-full bg-amber-300 text-[#7f1d1d] flex items-center justify-center text-2xl font-bold shadow-md">
                        ৳
                      </div>
                      <div
                        className="text-2xl text-amber-100"
                        style={{ fontFamily: "'Galada', cursive" }}
                      >
                        {formData.recipientName}-এর সালামি
                      </div>
                      <span className="text-xs font-semibold text-amber-200 bg-black/25 px-4 py-2 rounded-xl">
                        ট্যাপ করে খাম খুলুন
                      </span>
                    </button>
                  ) : (
                    <div className="eid-voucher-in max-w-sm mx-auto bg-[#fffcf5] text-[#241c13] rounded-2xl border-2 border-amber-500 p-6 shadow-2xl relative space-y-4">
                      <div className="border-b border-dashed border-amber-400 pb-3">
                        <p className="text-xs font-bold text-[#9a6714]">অফিসিয়াল ঈদ সালামি ভাউচার</p>
                        <h3
                          className="text-3xl sm:text-4xl text-[#9f1239] mt-1 tabular-nums"
                          style={{ fontFamily: "'Galada', cursive" }}
                        >
                          {formData.eidiAmount}
                        </h3>
                      </div>

                      <div className="text-xs sm:text-sm text-[#493b2a] space-y-1">
                        <p>
                          <strong>প্রাপক:</strong> {formData.recipientName}
                        </p>
                        <p>
                          <strong>দাতা:</strong> {formData.senderName}
                        </p>
                        {formData.eidiCondition.trim() && (
                          <p className="pt-1 text-[#0b3b29] font-semibold">
                            শর্ত: {formData.eidiCondition}
                          </p>
                        )}
                      </div>

                      {!salamiClaimed ? (
                        <button
                          type="button"
                          onClick={() => {
                            setSalamiClaimed(true);
                            showToast('সালামি ভাউচার বুক করা হয়েছে');
                          }}
                          className="w-full py-3 px-4 rounded-xl bg-[#9f1239] hover:bg-[#881337] text-amber-100 font-bold text-sm transition cursor-pointer min-h-[44px]"
                        >
                          সালামি দাবি কনফার্ম করুন
                        </button>
                      ) : (
                        <div className="eid-stamp inline-block border-2 border-[#0b3b29] text-[#0b3b29] font-extrabold text-sm px-4 py-1.5 rounded-xl bg-emerald-50">
                          সালামি বুকড ✓
                        </div>
                      )}
                    </div>
                  )}

                  {envelopeOpen && (
                    <button
                      type="button"
                      onClick={() => setScene(4)}
                      className="w-full py-3.5 px-6 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#071c15] font-bold text-sm sm:text-base transition cursor-pointer min-h-[48px]"
                    >
                      ফাইনাল ধাপে যান →
                    </button>
                  )}
                </div>
              )}

              {/* -------- SCENE 4: FINALE & CHECKOUT CTA (NO SHARE LINK) -------- */}
              {scene === 4 && (
                <div className="bg-[#0d2e23]/95 border border-amber-400/30 rounded-3xl p-6 sm:p-8 text-center shadow-2xl space-y-6">
                  {/* Eid Mosque Silhouette & Crescent */}
                  <svg viewBox="0 0 320 96" className="w-full max-w-[280px] mx-auto h-24">
                    <path
                      d="M154,10 A16,16 0 1,0 170,32 A12,12 0 1,1 154,10 Z"
                      fill="#fbbf24"
                    />
                    <rect x="30" y="54" width="12" height="38" fill="#174d3b" />
                    <path d="M28,54 L36,38 L44,54 Z" fill="#f59e0b" />
                    <path d="M95,92 L95,58 Q160,18 225,58 L225,92 Z" fill="#174d3b" />
                    <rect x="278" y="54" width="12" height="38" fill="#174d3b" />
                    <path d="M276,54 L284,38 L292,54 Z" fill="#f59e0b" />
                    <rect x="0" y="90" width="320" height="6" fill="#d97706" />
                  </svg>

                  <div>
                    <p className="text-xs font-medium text-amber-300">
                      {formData.eidType} · {formData.senderName} → {formData.recipientName}
                    </p>
                    <h2
                      className="text-4xl sm:text-5xl text-amber-100 mt-1"
                      style={{ fontFamily: "'Galada', cursive" }}
                    >
                      ঈদ মোবারক!
                    </h2>
                    <p className="text-xs sm:text-sm text-emerald-100/85 mt-2 max-w-md mx-auto">
                      এটি একটি প্রিভিউ। পেমেন্ট সম্পন্ন করলে আপনার দেওয়া নাম, ছবি, চিঠি ও সালামি ভাউচারসহ
                      ফাইনাল শেয়ারযোগ্য লিংক সরাসরি তৈরি করে দেওয়া হবে।
                    </p>
                  </div>

                  <div className="space-y-3 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setView('checkout');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#e2136e] to-[#be185d] hover:from-[#c8105f] hover:to-[#9d174d] text-white font-extrabold text-sm sm:text-base shadow-xl transition cursor-pointer min-h-[52px]"
                    >
                      পেমেন্ট করে ফাইনাল লিংক নিন (৳৯৯)
                    </button>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={resetPreviewInteractions}
                        className="py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-amber-100 text-xs sm:text-sm font-semibold transition cursor-pointer min-h-[44px]"
                      >
                        আবার শুরু থেকে দেখুন
                      </button>
                      <button
                        type="button"
                        onClick={() => setView('form')}
                        className="py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-amber-100 text-xs sm:text-sm font-semibold transition cursor-pointer min-h-[44px]"
                      >
                        তথ্য পরিবর্তন করুন
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </main>

          {/* Thumb-Zone Bottom Stepper Controls */}
          <footer className="sticky bottom-0 z-20 bg-[#071c15]/90 backdrop-blur-md border-t border-amber-400/15 py-2.5 px-4">
            <div className="max-w-xl mx-auto flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setScene((prev) => Math.max(0, prev - 1))}
                disabled={scene === 0}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-amber-100 text-xs font-semibold disabled:opacity-35 transition min-h-[40px] cursor-pointer disabled:cursor-default whitespace-nowrap"
              >
                ‹ আগের ধাপ
              </button>

              <div className="flex items-center gap-1.5">
                {SCENE_TITLES.map((title, idx) => (
                  <button
                    key={title}
                    type="button"
                    aria-label={title}
                    onClick={() => setScene(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === scene ? 'w-6 bg-amber-400' : 'w-2 bg-white/30 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setScene((prev) => Math.min(SCENE_TITLES.length - 1, prev + 1))}
                disabled={scene === SCENE_TITLES.length - 1}
                className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#071c15] text-xs font-bold disabled:opacity-35 transition min-h-[40px] cursor-pointer disabled:cursor-default whitespace-nowrap"
              >
                পরের ধাপ ›
              </button>
            </div>
          </footer>
        </div>
      )}

      {/* ================================================================= */}
      {/* VIEW 3: bKash ৳99 CHECKOUT & WHATSAPP ORDER DISPATCH              */}
      {/* ================================================================= */}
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
                className="w-[40px] h-[40px] rounded-full border border-[#f0dde3] bg-white flex items-center justify-center cursor-pointer text-[#1c191a] text-base"
              >
                ‹
              </button>
              <div className="font-extrabold text-[15px] text-[#1c191a]">bKash Payment</div>
              <div className="w-[40px]" />
            </div>

            <div className="bg-white rounded-[22px] p-5 border border-[#f5d3df] shadow-[0_8px_24px_rgba(28,25,26,0.06)] mb-3.5">
              <div className="text-[12px] font-semibold text-[#15803d] mb-1">
                Launch offer · 80% off · {formData.eidType}
              </div>
              <div className="text-[18px] font-extrabold text-[#1c191a] mb-3">
                {formData.recipientName}-এর জন্য ঈদ ও সালামি কার্ড
              </div>
              <div className="flex justify-between items-baseline border-b border-[#f5e6eb] pb-3 mb-3">
                <span className="text-[#786c70] font-semibold">To pay (bKash)</span>
                <div className="tabular-nums">
                  <span className="line-through text-[#a39599] text-[14px] mr-1.5">৳499</span>
                  <span className="text-[24px] font-extrabold text-[#e2136e]">৳99</span>
                </div>
              </div>
              <ul className="list-none text-[13px] text-[#1c191a] leading-[1.9] font-semibold">
                <li>✓ চাঁদ দেখা ও ফানুস প্রজ্বলন অভিজ্ঞতা</li>
                <li>✓ ছবি, হৃদয়ের চিঠি ও কাস্টম সালামি ভাউচার</li>
                <li>✓ যেকোনো ফোনে চলবে · ৯০ দিন সক্রিয় থাকবে</li>
              </ul>
            </div>

            {/* Receiver bKash Box */}
            <div
              className="border-2 border-[#f5a9c8] rounded-[22px] p-[18px] mb-3.5 shadow-[0_8px_22px_rgba(226,19,110,0.08)]"
              style={{ background: 'linear-gradient(135deg, #fff0f6 0%, #ffe3ef 100%)' }}
            >
              <div className="flex items-center justify-between mb-2.5 text-[12px] font-extrabold text-[#e2136e]">
                <span>bKash Personal / Send Money</span>
                <span className="tabular-nums">Amount: ৳99</span>
              </div>

              <div className="text-[12.5px] font-bold text-[#3b2730]">এই নম্বরে টাকা পাঠান:</div>
              <div className="flex items-center justify-between bg-white border-[1.5px] border-[#f5b8d0] rounded-[14px] py-3 px-3.5 my-2.5">
                <span className="text-[16px] font-extrabold text-[#e2136e] tracking-[0.4px] tabular-nums">
                  {BKASH_NUMBER}
                </span>
                <button
                  type="button"
                  onClick={handleCopyBkash}
                  className="bg-[#e2136e] text-white border-0 rounded-[10px] py-[8px] px-3.5 text-[12px] font-bold cursor-pointer min-h-[36px]"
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
                  htmlFor="eid-sender-bkash"
                  className="block text-[13px] font-bold text-[#1c191a] mb-1.5"
                >
                  যে নম্বর থেকে টাকা পাঠিয়েছেন (Sender bKash)
                </label>
                <div className="flex gap-2">
                  <div className="bg-[#fff5f8] border-[1.5px] border-[#f0e1e6] rounded-[14px] py-3 px-3 font-extrabold text-[14px] text-[#1c191a] flex items-center whitespace-nowrap">
                    +880
                  </div>
                  <input
                    id="eid-sender-bkash"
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
                  htmlFor="eid-txnid"
                  className="block text-[13px] font-bold text-[#1c191a] mb-1.5"
                >
                  বিকাশ Transaction ID (TxnID)
                </label>
                <input
                  id="eid-txnid"
                  type="text"
                  value={txnId}
                  onChange={(e) => setTxnId(e.target.value.toUpperCase())}
                  placeholder="e.g. 9B74K8L2M1"
                  className="w-full border-[1.5px] border-[#f0e1e6] rounded-[14px] px-4 py-3 text-base font-semibold text-[#1c191a] bg-[#fffcfd] outline-none uppercase focus:border-[#e2136e]"
                />
              </div>

              <div>
                <label
                  htmlFor="eid-cust-wa"
                  className="block text-[13px] font-bold text-[#1c191a] mb-1.5"
                >
                  ফাইনাল লিংক পাওয়ার জন্য আপনার WhatsApp নম্বর
                </label>
                <input
                  id="eid-cust-wa"
                  type="tel"
                  value={customerWhatsapp}
                  onChange={(e) => setCustomerWhatsapp(e.target.value)}
                  placeholder="যেমন: 017XXXXXXXX"
                  className="w-full border-[1.5px] border-[#f0e1e6] rounded-[14px] px-4 py-3 text-sm font-semibold text-[#1c191a] bg-[#fffcfd] outline-none focus:border-[#e2136e]"
                />
              </div>

              <div>
                <label
                  htmlFor="eid-cust-email"
                  className="block text-[13px] font-bold text-[#1c191a] mb-1.5"
                >
                  ইমেইল (ঐচ্ছিক)
                </label>
                <input
                  id="eid-cust-email"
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
              className="w-full border-0 rounded-full py-4 px-6 text-base font-bold text-white cursor-pointer flex items-center justify-center gap-2 transition active:scale-[0.98] min-h-[52px]"
              style={{
                background: 'linear-gradient(135deg, #e0316d 0%, #c81e56 100%)',
                boxShadow: '0 8px 20px rgba(216, 41, 100, 0.28)',
              }}
            >
              Submit TxnID &amp; Send via WhatsApp
            </button>

            {receiptData && (
              <div className="bg-[#ecfdf5] border-[1.5px] border-[#6ee7b7] text-[#065f46] rounded-[18px] p-4 mt-4 text-[13px] leading-[1.6] font-semibold space-y-2.5">
                <div>
                  <strong>TxnID ও ঈদ কার্ডের সব তথ্য প্রস্তুত হয়েছে!</strong>
                  <br />• <strong>প্রেরকের বিকাশ নম্বর:</strong> {receiptData.formattedSender}
                  <br />• <strong>TxnID:</strong> {receiptData.txnId}
                  <br />• <strong>প্রাপকের নম্বর:</strong> {BKASH_NUMBER}
                  <br />
                  <span className="inline-block mt-1 text-[12px]">
                    নিচের বাটনে ক্লিক করে আপনার পূরণ করা সব তথ্য WhatsApp-এ পাঠিয়ে দিন। পেমেন্ট ভেরিফাই
                    হওয়ার সাথে সাথেই ফাইনাল শেয়ার লিংক পেয়ে যাবেন।
                  </span>
                </div>

                <a
                  href={receiptData.waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-full bg-[#25D366] text-white text-[13.5px] font-extrabold flex items-center justify-center gap-2 no-underline shadow-sm min-h-[44px]"
                >
                  Send Full Details on WhatsApp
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
                  className="w-full py-2.5 px-4 rounded-full bg-white border border-[#6ee7b7] text-[#065f46] text-[12.5px] font-bold cursor-pointer min-h-[44px]"
                >
                  {copiedOrder ? '✓ সব তথ্য কপি হয়েছে!' : 'Copy Full Order Details'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
