"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight, Newspaper } from "lucide-react";

export default function BeritaHero() {
  return (
    <section className="min-h-[40vh] pt-12 md:pt-16 pb-16 bg-white dark:bg-[#020617]">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8">

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500 font-semibold mb-6"
        >
          <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Beranda</Link>
          <ChevronRight size={12} />
          <span className="text-slate-600 dark:text-slate-300">Berita</span>
        </motion.div>

        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-400/20 rounded-full px-4 py-2 mb-4"
          >
            <Newspaper size={13} className="text-blue-600 dark:text-blue-400" />
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
              Berita & Pengumuman
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-none text-slate-900 dark:text-white mb-4"
          >
            Informasi &{" "}
            <span className="text-blue-600 dark:text-blue-400">Berita Terkini</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-base md:text-lg text-slate-500 dark:text-slate-400 font-medium leading-relaxed"
          >
            Ikuti perkembangan terbaru seputar kegiatan, prestasi, dan pengumuman resmi dari SMAN 1.
          </motion.p>
        </div>

      </div>
    </section>
  );
}