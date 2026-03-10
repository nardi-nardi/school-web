"use client";

import { motion } from "framer-motion";
import { ChevronRight, GraduationCap, Sparkles, History, Target } from "lucide-react";
import Link from "next/link";

export default function ProfilHero() {
  return (
    <section className="relative overflow-hidden bg-white dark:bg-[#020617] transition-colors duration-500 pt-12 pb-20 md:pt-20 md:pb-32">
      
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40 dark:opacity-20">
        <div className="absolute -top-[10%] -right-[10%] w-[60%] h-[60%] bg-blue-400/20 blur-[120px] rounded-full" />
        <div className="absolute top-[20%] -left-[10%] w-[40%] h-[40%] bg-indigo-400/20 blur-[100px] rounded-full" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8">
        
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* KIRI */}
          <div className="lg:col-span-7">
            
            {/* Breadcrumb */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 mb-8 group"
            >
              <div className="h-[1px] w-8 bg-blue-600 dark:bg-blue-400 transition-all group-hover:w-12" />
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500">
                <Link href="/" className="hover:text-blue-600 transition-colors">Beranda</Link>
                <ChevronRight size={10} strokeWidth={3} />
                <span className="text-blue-600 dark:text-blue-400">Profil</span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="inline-block text-blue-600 dark:text-blue-400 font-bold text-sm mb-4 tracking-tighter italic">
                #TheLegacyContinues
              </span>

              <motion.h1 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tighter leading-[1.05] mb-8">
                Membangun <br />
                <span className="relative inline-block mt-2">
                  Potensi Global.
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="absolute -bottom-2 left-0 h-3 bg-blue-600/10 dark:bg-blue-400/20 -z-10"
                  />
                </span>
              </motion.h1>
            </motion.div>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-base md:text-lg text-slate-500 dark:text-slate-400 font-medium leading-relaxed max-w-xl mb-10"
            >
              Lebih dari sekadar sekolah. Kami adalah ekosistem tempat inovasi,
              karakter, dan ambisi bertemu untuk menciptakan masa depan.
            </motion.p>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-6"
            >
              {[
                { label: "Visi Misi", icon: Target, href: "#visi-misi" },
                { label: "Sejarah", icon: History, href: "#sejarah" },
                { label: "Fasilitas", icon: Sparkles, href: "#fasilitas" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <item.icon size={16} className="text-blue-600 dark:text-blue-400" />
                  {item.label}
                </Link>
              ))}
            </motion.div>
          </div>

          {/* KANAN: Floating Cards */}
          <div className="lg:col-span-5 relative h-[380px] md:h-[460px]">

            {/* Card Akreditasi */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
              className="absolute top-0 right-0 w-60 md:w-68 p-7 md:p-8 rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-white/10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] dark:shadow-none z-30"
            >
              <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white mb-5 shadow-lg shadow-blue-600/20">
                <GraduationCap size={24} />
              </div>
              <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-2">
                Peringkat Akreditasi
              </h3>
              <div className="flex items-baseline gap-2">
                <span className="text-6xl font-black text-slate-900 dark:text-white leading-none">
                  A
                </span>
                <span className="text-sm font-bold text-blue-600 dark:text-blue-400 uppercase italic">
                  Unggul
                </span>
              </div>
              <p className="mt-3 text-xs font-medium text-slate-400 dark:text-slate-500 leading-relaxed">
                Terakreditasi secara nasional dengan standar mutu pendidikan tertinggi.
              </p>
            </motion.div>

            {/* Card Since */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute bottom-8 left-0 md:left-8 w-44 p-6 rounded-[2rem] bg-blue-600/10 dark:bg-blue-400/5 backdrop-blur-xl border border-blue-100 dark:border-white/5 z-40"
            >
              <span className="block text-[10px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-1">
                Since
              </span>
              <span className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">
                1995
              </span>
              <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mt-2 leading-tight uppercase tracking-tighter">
                Tiga Dekade <br /> Dedikasi Pendidikan
              </p>
            </motion.div>

            {/* Decorative Circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 border-2 border-dashed border-slate-100 dark:border-white/5 rounded-full animate-[spin_20s_linear_infinite] z-10 pointer-events-none" />

          </div>
        </div>
      </div>
    </section>
  );
}