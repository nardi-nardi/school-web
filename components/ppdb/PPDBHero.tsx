"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight, ClipboardList, Calendar, Users } from "lucide-react";

const stats = [
  { icon: Users, label: "Kuota Tersedia", value: "360 Siswa" },
  { icon: ClipboardList, label: "Jalur Pendaftaran", value: "4 Jalur" },
  { icon: Calendar, label: "Batas Pendaftaran", value: "30 Juni 2025" },
];

export default function PPDBHero() {
  return (
    // 1. Padding bottom ditingkatkan signifikan (pb-32 md:pb-48)
    <section className="relative w-full pt-12 md:pt-16 pb-32 md:pb-48 bg-white dark:bg-[#020617] overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8">

        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          // mb ditingkatkan jadi mb-10 agar tidak terlalu dekat dengan konten bawah
          className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500 font-semibold mb-10"
        >
          <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Beranda</Link>
          <ChevronRight size={12} />
          <span className="text-slate-600 dark:text-slate-300">PPDB</span>
        </motion.div>

        {/* Layout Grid/Flex tetap terjaga, items-start agar konten tetap rapi di atas */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-16 lg:gap-20">
          
          <div className="max-w-2xl">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-400/20 rounded-full px-4 py-2 mb-8"
            >
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
                Pendaftaran Sedang Dibuka
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              // Tracking & leading disesuaikan untuk kesan lebih premium dan lega
              className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tighter leading-[1.05] text-slate-900 dark:text-white mb-8"
            >
              Penerimaan Peserta{" "}
              <span className="text-blue-600 dark:text-blue-400">
                Didik Baru
              </span>{" "}
              2025/2026
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              // Font size naik ke text-lg/xl agar seimbang dengan ruang kosong
              className="text-lg md:text-xl text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-10 max-w-[90%]"
            >
              Bergabunglah bersama ribuan siswa berprestasi di SMAN 1.
              Daftarkan diri sekarang dan raih masa depan gemilang bersama kami.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#alur"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-base font-bold px-8 py-4 rounded-2xl transition-all duration-300 shadow-xl shadow-blue-600/25 active:scale-95"
              >
                <ClipboardList size={18} />
                Daftar Sekarang
              </a>
              <a
                href="#jalur"
                className="inline-flex items-center gap-2 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 text-base font-bold px-8 py-4 rounded-2xl transition-all duration-300 border border-slate-200 dark:border-white/10"
              >
                Lihat Jalur Masuk
              </a>
            </motion.div>
          </div>

          {/* Stats Section - Diberi padding top sedikit agar sejajar secara visual dengan baris pertama teks */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col gap-5 lg:min-w-[320px] lg:pt-10"
          >
            {stats.map((s, i) => (
              <div
                key={i}
                className="flex items-center gap-5 p-6 rounded-[2rem] bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 shadow-xl shadow-slate-200/50 dark:shadow-none transition-transform hover:scale-[1.02]"
              >
                <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-400/20 flex items-center justify-center shrink-0">
                  <s.icon size={24} className="text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500 mb-1">
                    {s.label}
                  </p>
                  <p className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
                    {s.value}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}