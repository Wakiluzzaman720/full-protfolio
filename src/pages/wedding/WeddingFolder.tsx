import type { PageRoute } from '../../types/routes';

interface WeddingFolderProps {
  onNavigate: (page: PageRoute) => void;
}

export default function WeddingFolder({ onNavigate }: WeddingFolderProps) {
  return (
    <div
      className="min-h-screen bg-[#faf7ff] text-[#231b3a] leading-[1.6]"
      style={{ fontFamily: "'Hind Siliguri', sans-serif" }}
    >
      {/* Top Header */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-[#eee6fb]">
        <div className="max-w-[1040px] mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="px-3.5 py-2 rounded-xl bg-[#f3edff] hover:bg-[#e5d9fc] text-[#4c1d95] text-xs sm:text-sm font-bold transition cursor-pointer flex items-center gap-1.5"
            >
              <span>←</span>
              <span>My Projects-এ ফিরুন</span>
            </button>
          </div>

          <div className="flex items-center gap-4 text-sm font-semibold">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-[#231b3a] hover:text-[#6d32c9] transition cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="text-[#231b3a] hover:text-[#6d32c9] transition cursor-pointer"
            >
              Gallery
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="text-[#231b3a] hover:text-[#6d32c9] transition cursor-pointer"
            >
              Contact
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1040px] mx-auto px-4 py-8 sm:py-12">
        {/* Folder Breadcrumb + Title */}
        <div className="bg-white rounded-3xl border border-[#e5d9fa] shadow-[0_14px_40px_rgba(42,21,72,0.06)] p-6 sm:p-8 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#6d32c9] bg-[#f3edff] px-3.5 py-1.5 rounded-full">
              <span>📁</span>
              <span>My Projects</span>
              <span className="text-[#b59ee6]">/</span>
              <span>Wedding Collection (২টি টেমপ্লেট)</span>
            </div>

            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold bg-[#dcfce7] text-[#15803d] px-3 py-1.5 rounded-full">
              <span>💳</span>
              <span>প্রতিটি ডিজাইন মাত্র ৳৯৯</span>
            </span>
          </div>

          <h1
            className="text-3xl sm:text-4xl text-[#231b3a] mb-2"
            style={{ fontFamily: "'Galada', cursive" }}
          >
            💍 বিয়ের ডিজিটাল নিমন্ত্রণপত্র ফোল্ডার
          </h1>
          <p className="text-[#6f6885] text-sm sm:text-base max-w-2xl">
            এখানে বিয়ের জন্য ২টি আলাদা থিমের ইন্টারেক্টিভ ডিজিটাল কার্ড রয়েছে। আপনার পছন্দের থিমটি বেছে
            নিয়ে তথ্য পূরণ করুন, ফ্রি প্রিভিউ দেখুন এবং বিকাশে ৳৯৯ পেমেন্টের পর WhatsApp-এ ফাইনাল লিংক বুঝে নিন।
          </p>
        </div>

        {/* Folder Grid: 2 Wedding Templates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Rickshaw Art & Wedding Car */}
          <div className="group bg-white rounded-3xl border-2 border-amber-200 shadow-[0_12px_34px_rgba(180,83,9,0.08)] overflow-hidden flex flex-col justify-between transition hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(180,83,9,0.14)]">
            <div>
              {/* Visual Preview Banner */}
              <div className="p-4 bg-gradient-to-br from-amber-50 via-[#fffdf7] to-emerald-50 border-b border-amber-100">
                <div className="wed-rickshaw-frame rounded-2xl p-4 text-center">
                  <div className="flex items-center justify-between text-[11px] font-bold mb-2">
                    <span className="bg-red-100 text-red-800 px-2.5 py-0.5 rounded-full">
                      ডিজাইন ১
                    </span>
                    <span className="bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">
                      EN / বাংলা
                    </span>
                  </div>
                  <div className="text-4xl my-2">🚗💐</div>
                  <h2
                    className="text-2xl sm:text-3xl text-red-700 leading-tight"
                    style={{ fontFamily: "'Galada', cursive" }}
                  >
                    রিকশা আর্ট ও গাড়ির যাত্রা
                  </h2>
                  <p className="text-xs font-semibold text-slate-600 mt-1">
                    Traditional Rickshaw Border &amp; Animated Car
                  </p>
                </div>
              </div>

              {/* Description & Features */}
              <div className="p-5 sm:p-6 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-extrabold text-slate-900">
                    Digital Biye Card (রিকশা আর্ট)
                  </h3>
                  <span className="text-sm font-extrabold text-[#e2136e] bg-pink-50 border border-pink-200 px-2.5 py-0.5 rounded-full">
                    ৳99
                  </span>
                </div>
                <p className="text-sm text-slate-600">
                  ঐতিহ্যবাহী রিকশা আর্ট ফ্রেম, গেট ওপেনিং অ্যানিমেশন, স্ক্রল করলেই চলন্ত বিয়ের গাড়ি, লাইভ
                  কাউন্টডাউন এবং গুগল ম্যাপসহ সম্পূর্ণ নিমন্ত্রণপত্র।
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1 text-xs font-semibold text-amber-900">
                  <span className="bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg">
                    🌼 গায়ে হলুদ
                  </span>
                  <span className="bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg text-emerald-900">
                    🎊 শুভ বিবাহ
                  </span>
                  <span className="bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-lg text-rose-900">
                    🍛 বউভাত
                  </span>
                  <span className="bg-indigo-50 border border-indigo-200 px-2.5 py-1 rounded-lg text-indigo-900">
                    📅 ক্যালেন্ডার &amp; ম্যাপ
                  </span>
                </div>
              </div>
            </div>

            <div className="px-5 sm:px-6 pb-6">
              <button
                type="button"
                onClick={() => onNavigate('wedding-rickshaw')}
                className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-red-700 via-red-600 to-amber-600 hover:from-red-800 hover:to-amber-700 text-white font-bold text-sm sm:text-base shadow-lg transition cursor-pointer flex items-center justify-center gap-2"
              >
                <span>🚗</span>
                <span>এই কার্ডটি তৈরি করুন</span>
                <span>→</span>
              </button>
            </div>
          </div>

          {/* Card 2: Old Dhaka Wedding Invitation */}
          <div className="group bg-white rounded-3xl border-2 border-[#e5c49b] shadow-[0_12px_34px_rgba(184,74,57,0.09)] overflow-hidden flex flex-col justify-between transition hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(184,74,57,0.16)]">
            <div>
              {/* Visual Preview Banner */}
              <div className="p-4 bg-gradient-to-br from-[#fdf5e6] via-[#f8eedc] to-[#f4dcd6] border-b border-[#ead2b7]">
                <div className="dhk-paper-texture rounded-2xl border-2 border-[#c47a49] p-4 text-center shadow-inner">
                  <div className="flex items-center justify-between text-[11px] font-bold mb-2">
                    <span className="bg-[#b84a39] text-amber-50 px-2.5 py-0.5 rounded-full">
                      নতুন · ডিজাইন ২
                    </span>
                    <span className="bg-amber-100 text-[#8c3224] px-2.5 py-0.5 rounded-full">
                      ৯টি দৃশ্য · ৩টি ছবি
                    </span>
                  </div>
                  <div className="text-4xl my-2">🚲☕</div>
                  <h2
                    className="text-2xl sm:text-3xl text-[#b84a39] leading-tight"
                    style={{ fontFamily: "'Galada', cursive" }}
                  >
                    পুরান ঢাকা ওয়েডিং কার্ড
                  </h2>
                  <p className="text-xs font-semibold text-[#7a4434] mt-1">
                    Street Panning Bicycle Couple &amp; Cha-Wala Theme
                  </p>
                </div>
              </div>

              {/* Description & Features */}
              <div className="p-5 sm:p-6 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-extrabold text-[#4a2c2a]">
                    পুরান ঢাকা নিমন্ত্রণ (সাইকেল থিম)
                  </h3>
                  <span className="text-sm font-extrabold text-[#e2136e] bg-pink-50 border border-pink-200 px-2.5 py-0.5 rounded-full">
                    ৳99
                  </span>
                </div>
                <p className="text-sm text-[#6b483d]">
                  সোয়াইপ বা স্ক্রল করলেই পুরান ঢাকার ইটের রাস্তায় সাইকেল চালিয়ে এগিয়ে যাবে বর-কনে! সাথে
                  থাকছে চায়ের আড্ডা, দেয়ালচিত্র গল্প ও ৩টি ছবির ফটো স্টুডিও গ্যালারি।
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1 text-xs font-semibold">
                  <span className="bg-[#fdf0d5] border border-[#f59e0b]/40 text-[#9a4d09] px-2.5 py-1 rounded-lg">
                    📖 আমাদের গল্প
                  </span>
                  <span className="bg-[#e6efe4] border border-emerald-300 text-emerald-900 px-2.5 py-1 rounded-lg">
                    🌿 হলুদ, মেহেদি, আকদ
                  </span>
                  <span className="bg-[#fff8ee] border border-[#d97706]/40 text-[#8c3224] px-2.5 py-1 rounded-lg">
                    ☕ চা-ওয়ালা কর্নার
                  </span>
                  <span className="bg-[#f4dcd6] border border-[#c96b59]/40 text-[#7f1d1d] px-2.5 py-1 rounded-lg">
                    📸 ফটো স্টুডিও
                  </span>
                </div>
              </div>
            </div>

            <div className="px-5 sm:px-6 pb-6">
              <button
                type="button"
                onClick={() => onNavigate('wedding-old-dhaka')}
                className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#b84a39] to-[#963324] hover:from-[#a13d2e] hover:to-[#7c271a] text-amber-50 font-bold text-sm sm:text-base shadow-lg transition cursor-pointer flex items-center justify-center gap-2"
              >
                <span>🚲</span>
                <span>এই কার্ডটি তৈরি করুন</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="mt-8 bg-white rounded-2xl border border-[#eee6fb] p-5 text-center text-xs sm:text-sm text-[#5c5373] shadow-xs">
          🔒 <strong className="text-[#231b3a]">নিরাপদ অর্ডার সিস্টেম:</strong> আপনি যেকোনো কার্ড ফ্রিতে সাজিয়ে
          সম্পূর্ণ প্রিভিউ দেখতে পারবেন। পেমেন্ট (৳৯৯ বিকাশ) করার আগে কোনো ফাইনাল লিংক তৈরি হবে না — পেমেন্ট
          সাবমিট করলেই আপনার পূরণ করা সব তথ্য আমাদের WhatsApp-এ (01799615706) চলে যাবে।
        </div>
      </main>
    </div>
  );
}
