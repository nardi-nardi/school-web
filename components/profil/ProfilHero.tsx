"use client";

import { motion } from "framer-motion";
import { ChevronRight, GraduationCap, Sparkles, History, Target } from "lucide-react";
import Link from "next/link";

export default function ProfilHero() {
  return (
    // Menggunakan pt-10 md:pt-14 agar sejajar dengan hero lainnya
    <section className="relative w-full pt-10 md:pt-14 pb-32 md:pb-48 bg-white dark:bg-[#020617] overflow-hidden">
      
      {/* Background Decor halus */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-50/50 dark:bg-blue-600/[0.02] blur-3xl -z-10" />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* KOLOM KIRI: Sekarang identik dengan Akademik/PPDB Hero */}
          <div className="lg:col-span-7">
            
            {/* Breadcrumb - Clean style tanpa garis samping */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500 font-semibold mb-10"
            >
              <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-[10px] tracking-widest uppercase">Beranda</Link>
              <ChevronRight size={10} className="opacity-50" />
              <span className="text-blue-600 dark:text-blue-400 font-bold text-[10px] tracking-widest uppercase">Profil</span>
            </motion.div>

            {/* Badge - Menyamakan komponen "Program Unggulan" di Akademik */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-400/20 rounded-full px-5 py-2.5 mb-10"
            >
              <Sparkles size={14} className="text-blue-600 dark:text-blue-400" />
              <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em]">
                Tentang Kami
              </span>
            </motion.div>

            {/* Headline - Leading ditingkatkan & Tanpa dekorasi garis bawah */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[1.15] text-slate-900 dark:text-white mb-12"
            >
              Membangun <br />
              <span className="text-blue-600 dark:text-blue-400">
                Potensi Global.
              </span>
            </motion.h1>

            {/* Subheading - Menggunakan leading loose dan mt-10 agar renggang */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-lg md:text-xl text-slate-500 dark:text-slate-400 font-medium leading-loose max-w-2xl mt-10 mb-12"
            >
              Lebih dari sekadar sekolah. Kami adalah ekosistem tempat inovasi,
              karakter, dan ambisi bertemu untuk menciptakan masa depan yang gemilang bagi setiap siswa.
            </motion.p>

            {/* Quick Links Style Baru */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-x-10 gap-y-6"
            >
              {[
                { label: "Visi Misi", icon: Target, href: "#visi-misi" },
                { label: "Sejarah", icon: History, href: "#sejarah" },
                { label: "Fasilitas", icon: Sparkles, href: "#fasilitas" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.15em] text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-all"
                >
                  <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <item.icon size={14} />
                  </div>
                  {item.label}
                </Link>
              ))}
            </motion.div>
          </div>

          {/* KANAN: Tetap menggunakan Floating Cards yang sudah solid */}
          <div className="lg:col-span-5 relative flex justify-end lg:pt-12">
            <div className="relative h-[450px] w-full max-w-[420px]">
              {/* Card Akreditasi */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
                className="absolute top-0 right-0 w-64 md:w-72 p-8 md:p-10 rounded-[3rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-white/10 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] z-30"
              >
                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-xl shadow-blue-600/30">
                  <GraduationCap size={28} />
                </div>
                <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3">Peringkat</h3>
                <div className="flex items-baseline gap-3">
                  <span className="text-7xl font-black text-slate-900 dark:text-white leading-none">A</span>
                  <span className="text-base font-bold text-blue-600 uppercase italic">Unggul</span>
                </div>
              </motion.div>

              {/* Card Sejarah */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="absolute bottom-10 left-0 w-52 p-8 rounded-[2.5rem] bg-blue-600 text-white shadow-2xl shadow-blue-600/20 z-40"
              >
                <span className="block text-[11px] font-black uppercase tracking-widest opacity-80 mb-2">Since</span>
                <span className="text-5xl font-black tracking-tighter">1995</span>
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}