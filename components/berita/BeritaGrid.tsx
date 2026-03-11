"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Search, Calendar, ArrowRight, Clock } from "lucide-react";
import { beritaList } from "@/data/berita";

const kategoriList = ["Semua", "Prestasi", "Kegiatan", "Pengumuman", "Akademik"];

export default function BeritaGrid() {
  const [aktifKategori, setAktifKategori] = useState("Semua");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return beritaList.filter((b) => {
      const matchKategori = aktifKategori === "Semua" || b.kategori === aktifKategori;
      const matchSearch =
        b.judul.toLowerCase().includes(search.toLowerCase()) ||
        b.ringkasan.toLowerCase().includes(search.toLowerCase());
      return matchKategori && matchSearch;
    });
  }, [aktifKategori, search]);

  return (
    <section className="pb-24 md:pb-32 bg-white dark:bg-[#020617]">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8">

        {/* Search + Filter */}
        <div className="flex flex-col lg:flex-row gap-4 mb-10">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Cari berita..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {kategoriList.map((k) => (
              <button
                key={k}
                onClick={() => setAktifKategori(k)}
                className={`shrink-0 text-xs font-bold px-5 py-2.5 rounded-xl border transition-all ${
                  aktifKategori === k
                    ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/20"
                    : "bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:border-blue-400"
                }`}
              >
                {k}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Berita - 4 Kolom yang Pas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="col-span-1 sm:col-span-2 lg:col-span-4 text-center py-20"
              >
                <p className="text-slate-400 font-medium">Tidak ada berita ditemukan.</p>
              </motion.div>
            ) : (
              filtered.map((b) => (
                <motion.div
                  key={b.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3, type: "spring", bounce: 0.2 }}
                >
                  <Link
                    href={`/berita/${b.slug}`}
                    className="group flex flex-col h-full rounded-[2rem] bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 overflow-hidden hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1.5 transition-all duration-500"
                  >
                    {/* Thumbnail - Rasio 4:3 */}
                    <div className="relative aspect-[4/3] w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div className={`absolute inset-0 opacity-80 transition-transform duration-700 group-hover:scale-110 ${b.gradientBg}`} />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <b.icon size={40} className="text-white/40 group-hover:rotate-6 transition-transform" />
                      </div>
                      <div className="absolute top-4 left-4">
                        <span className={`text-[9px] font-black uppercase tracking-widest text-white px-3 py-1.5 rounded-lg backdrop-blur-md ${b.badgeBg}`}>
                          {b.kategori}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                          <Calendar size={11} className="text-blue-500" />
                          {b.tanggal}
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                          <Clock size={11} className="text-blue-500" />
                          {b.readTime}
                        </div>
                      </div>

                      <h3 className="text-[17px] font-extrabold text-slate-900 dark:text-white leading-[1.3] mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {b.judul}
                      </h3>

                      <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6 line-clamp-2">
                        {b.ringkasan}
                      </p>

                      <div className="mt-auto pt-5 border-t border-slate-100 dark:border-white/5 flex items-center">
                        <span className="text-[11px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest flex items-center gap-1">
                          Selengkapnya
                          <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}