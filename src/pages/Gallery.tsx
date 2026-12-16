import { useState } from 'react';
import type { PageRoute } from '../types/routes';
import riverSunsetImg from '../assets/images/gallery_river_sunset_1797323543279.jpg';
import rainWindowImg from '../assets/images/gallery_rain_window_1797323541835.jpg';
import teaHillsImg from '../assets/images/gallery_tea_hills_1797323543666.jpg';
import dhakaDuskImg from '../assets/images/gallery_dhaka_dusk_1797323543199.jpg';
import coffeeDeskImg from '../assets/images/gallery_coffee_desk_1797323544408.jpg';
import nightLanternsImg from '../assets/images/gallery_night_lanterns_1797323542671.jpg';

interface GalleryProps {
  onNavigate: (page: PageRoute) => void;
}

interface GalleryPhoto {
  id: number;
  src: string;
  title: string;
  location: string;
  story: string;
  tag: string;
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 1,
    src: riverSunsetImg,
    title: 'নদীর বুকে গোধূলি',
    location: 'Padma Riverside',
    story: 'সন্ধ্যার শান্ত বাতাস আর সোনালি সূর্যাস্ত—নৌকার পালে দিনের শেষ আলোর ছোঁয়া।',
    tag: 'Golden Hour',
  },
  {
    id: 2,
    src: rainWindowImg,
    title: 'বৃষ্টিভেজা জানালার বিকেল',
    location: 'Monsoon Afternoon',
    story: 'কাঁচের জানালায় বৃষ্টির ফোঁটা আর ঝাপসা শহরের আলো—চুপচাপ বসে থাকার প্রিয় সময়।',
    tag: 'Monsoon',
  },
  {
    id: 3,
    src: teaHillsImg,
    title: 'সবুজ চায়ের পাহাড়',
    location: 'Sylhet Tea Garden',
    story: 'ভোরের কুয়াশা ভেদ করে জেগে ওঠা চায়ের বাগান আর অসীম সবুজের আহ্বান।',
    tag: 'Nature',
  },
  {
    id: 4,
    src: dhakaDuskImg,
    title: 'ঢাকার সন্ধ্যার আকাশ',
    location: 'Dhaka Cityscape',
    story: 'ব্যস্ত শহরের কোলাহলের মাঝেও ছাদের ওপর থেকে দেখা রঙিন গোধূলির আকাশ।',
    tag: 'Urban Dusk',
  },
  {
    id: 5,
    src: coffeeDeskImg,
    title: 'কফি ও কোডিং রাত',
    location: 'Late Night Desk',
    story: 'এক কাপ গরম কফি আর কোডের লাইনে নতুন কোনো আইডিয়া বাস্তবে রূপ নেওয়ার মুহূর্ত।',
    tag: 'Workspace',
  },
  {
    id: 6,
    src: nightLanternsImg,
    title: 'উৎসবের রাতের আলো',
    location: 'Festive Evening',
    story: 'রঙিন লণ্ঠন আর নরম আলোয় সাজানো এক মায়াবী উৎসবমুখর সন্ধ্যা।',
    tag: 'Lights',
  },
];

export default function Gallery({ onNavigate }: GalleryProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  const navItems: { label: string; route: PageRoute }[] = [
    { label: 'Home', route: 'home' },
    { label: 'My Projects', route: 'projects' },
    { label: 'Gallery', route: 'gallery' },
    { label: 'Contact', route: 'contact' },
  ];

  return (
    <div
      className="min-h-screen bg-[#0c0e16] text-slate-100 flex flex-col"
      style={{ fontFamily: "'Hind Siliguri', 'Inter', sans-serif" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-30 bg-[#0c0e16]/85 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 font-extrabold tracking-tight text-white cursor-pointer"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white text-xs font-black">
              W.Z
            </span>
            <span>GALLERY</span>
          </button>

          <nav className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {navItems.map((item) => {
              const active = item.route === 'gallery';
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-10 flex-1">
        <div className="max-w-2xl mb-9">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full mb-3">
            Visual Stories
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">
            আমার ক্যামেরা ও মুহূর্তের গ্যালারি
          </h1>
          <p className="text-slate-400 text-sm sm:text-base">
            প্রকৃতি, শহর, বৃষ্টি আর কাজের রাতের কিছু প্রিয় ফ্রেম। যেকোনো ছবিতে ক্লিক করে বড় করে দেখতে পারবেন।
          </p>
        </div>

        {/* Masonry Columns Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {GALLERY_PHOTOS.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedPhoto(photo)}
              className="group block w-full break-inside-avoid rounded-2xl overflow-hidden bg-slate-900 border border-white/10 hover:border-emerald-400/50 transition text-left cursor-pointer shadow-xl"
            >
              <div className="relative overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 text-[11px] font-bold bg-black/60 backdrop-blur-sm text-emerald-300 px-2.5 py-1 rounded-full border border-white/10">
                  {photo.tag}
                </span>
              </div>
              <div className="p-4">
                <div className="text-xs text-emerald-400 font-semibold mb-1">{photo.location}</div>
                <h2 className="text-lg font-bold text-white mb-1">{photo.title}</h2>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{photo.story}</p>
              </div>
            </button>
          ))}
        </div>
      </main>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="max-w-2xl w-full bg-slate-900 border border-white/15 rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-black">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                className="w-full max-h-[65vh] object-contain mx-auto"
              />
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/70 text-white hover:bg-black flex items-center justify-center text-lg cursor-pointer border border-white/20"
              >
                ×
              </button>
            </div>
            <div className="p-5 flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  {selectedPhoto.tag} • {selectedPhoto.location}
                </div>
                <h3 className="text-xl font-extrabold text-white mt-1">{selectedPhoto.title}</h3>
                <p className="text-sm text-slate-300 mt-1.5">{selectedPhoto.story}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
              >
                বন্ধ করুন
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="border-t border-white/10 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} MD. WAKILUZZAMAN • Gallery
      </footer>
    </div>
  );
}
