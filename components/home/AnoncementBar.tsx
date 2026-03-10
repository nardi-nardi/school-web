"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronRight, Sparkles } from "lucide-react";
import Link from "next/link";

const announcements = [
  { id: 1, text: "PPDB Tahun Ajaran 2025/2026 telah resmi dibuka. Kuota terbatas!", href: "/ppdb" },
  { id: 2, text: "Pengumuman hasil seleksi OSN Tingkat Provinsi 2025.", href: "/berita" },
  { id: 3, text: "Selamat! Tim SMAN 1 meraih Juara 1 Olimpiade Sains Nasional.", href: "/prestasi" },
];

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  const [current, setCurrent] = useState(0);

  // Fitur Auto-Slide: Berganti setiap 5 detik
  useEffect(() => {
    if (!visible) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % announcements.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [visible]);

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: "auto", opacity: 1 }}
        exit={{ height: 0, opacity: 0, transition: { duration: 0.3 } }}
        className="relative z-[60] bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 text-white overflow-hidden shadow-md"
      >
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay" />

        <div className="container mx-auto px-4 py-2.5 flex items-center justify-between gap-4 relative z-10">
          
          {/* Content Area */}
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="hidden sm:flex items-center justify-center w-6 h-6 rounded-full bg-white/10 backdrop-blur-sm shrink-0">
              <Sparkles size={12} className="text-blue-200" />
            </div>
            
            <div className="flex items-center gap-2 overflow-hidden text-[13px] md:text-sm font-medium">
              <AnimatePresence mode="wait">
                <motion.span
                  key={current}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="truncate tracking-wide"
                >
                  {announcements[current].text}
                </motion.span>
              </AnimatePresence>
              
              <Link
                href={announcements[current].href}
                className="shrink-0 text-blue-200 hover:text-white hover:underline flex items-center gap-0.5 font-bold transition-colors ml-1"
              >
                Detail <ChevronRight size={14} />
              </Link>
            </div>
          </div>

          {/* Navigation Dots & Close Button */}
          <div className="flex items-center gap-4 shrink-0">
            
            <div className="hidden sm:flex items-center gap-1.5">
              {announcements.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === current ? "bg-white w-4" : "bg-white/30 w-1.5 hover:bg-white/50"
                  }`}
                  aria-label={`Go to announcement ${i + 1}`}
                />
              ))}
            </div>

            <div className="w-[1px] h-4 bg-white/20 hidden sm:block" />

            <button
              onClick={() => setVisible(false)}
              className="p-1 text-white/60 hover:text-white hover:bg-white/10 rounded-md transition-all"
              aria-label="Close announcement"
            >
              <X size={16} />
            </button>
          </div>

        </div>
      </motion.div>
    </AnimatePresence>
  );
}