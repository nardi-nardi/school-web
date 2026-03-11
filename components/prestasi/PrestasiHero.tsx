"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight, BookOpen } from "lucide-react";

export default function AkademikHero() {
  return (
    // 1. pb ditingkatkan signifikan (pb-32 sampai pb-48) untuk merenggangkan bagian bawah
    <section className="relative w-full pt-12 md:pt-16 pb-32 md:pb-48 bg-white dark:bg-[#020617] overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-start">
          
          <div className="max-w-2xl pt-2">
            {/* Breadcrumb */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500 font-semibold mb-8"
            >
              <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Beranda</Link>
              <ChevronRight size={12} />
              <span className="text-slate-600 dark:text-slate-300">Akademik</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-400/20 rounded-full px-4 py-2 mb-6"
            >
              <BookOpen size={13} className="text-blue-600 dark:text-blue-400" />
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
                Program Akademik
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tighter leading-[1.1] text-slate-900 dark:text-white mb-8"
            >
              Pendidikan Berkualitas{" "}
              <span className="text-blue-600 dark:text-blue-400">
                untuk Masa Depan
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-lg md:text-xl text-slate-500 dark:text-slate-400 font-medium leading-relaxed max-w-[90%]"
            >
              Kami menyediakan program akademik yang komprehensif dengan kurikulum nasional
              berbasis Merdeka Belajar, didukung tenaga pendidik berpengalaman dan fasilitas modern.
            </motion.p>
          </div>

          {/* Kolom Kanan Tetap Ada untuk Menyeimbangkan Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="hidden lg:flex justify-end pt-12"
          >
            <div className="w-full max-w-md aspect-[4/3] rounded-[2rem] bg-gradient-to-tr from-slate-100 to-white dark:from-[#080f26] dark:to-[#0f172a] border border-slate-200 dark:border-slate-800 flex items-center justify-center relative shadow-2xl dark:shadow-blue-900/5 overflow-hidden">
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-500/10 blur-[50px] rounded-full"></div>
                <BookOpen size={80} strokeWidth={1} className="text-slate-300 dark:text-slate-700 relative z-10" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}