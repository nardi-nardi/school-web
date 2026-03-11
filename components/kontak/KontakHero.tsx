"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight, Phone } from "lucide-react";

export default function KontakHero() {
  return (
    <section className="pt-16 md:pt-24 pb-12 bg-white dark:bg-[#020617] relative overflow-hidden">
      {/* Efek glow tipis di background digeser ke kiri atas */}
      <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[400px] bg-blue-500/10 dark:bg-blue-500/20 blur-[100px] rounded-full pointer-events-none" />

      {/* Ubah items-center & text-center menjadi items-start & text-left */}
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8 relative z-10 flex flex-col items-start text-left">
        
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500 font-semibold mb-8"
        >
          <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Beranda</Link>
          <ChevronRight size={12} />
          <span className="text-slate-600 dark:text-slate-300">Kontak</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 bg-blue-50 dark:bg-white/5 border border-blue-100 dark:border-white/10 rounded-full px-4 py-2.5 mb-6 shadow-sm"
        >
          <Phone size={14} className="text-blue-600 dark:text-blue-400" />
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
            Hubungi Kami
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-slate-900 dark:text-white mb-6 max-w-3xl"
        >
          Kami Siap{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400">
            Membantu
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-base md:text-lg text-slate-500 dark:text-slate-400 font-medium leading-relaxed max-w-2xl"
        >
          Ada pertanyaan seputar PPDB, akademik, atau informasi lainnya? 
          Jangan ragu untuk menghubungi kami melalui berbagai saluran yang tersedia di bawah ini.
        </motion.p>

      </div>
    </section>
  );
}