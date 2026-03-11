"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight, BookOpen, GraduationCap, Award, Sparkles, CheckCircle2 } from "lucide-react";

export default function AkademikHero() {
  return (
    // Padding top tetap tipis sesuai permintaan sebelumnya, padding bottom tetap luas
    <section className="relative w-full pt-10 md:pt-14 pb-32 md:pb-48 bg-white dark:bg-[#020617] overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-50/50 dark:bg-blue-600/[0.02] blur-3xl -z-10" />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* KOLOM KIRI */}
          <div className="lg:col-span-7">
            
            {/* Breadcrumb - Spacing mb-10 agar lebih renggang */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500 font-semibold mb-10"
            >
              <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-[10px] tracking-widest uppercase">Beranda</Link>
              <ChevronRight size={10} className="opacity-50" />
              <span className="text-blue-600 dark:text-blue-400 font-bold text-[10px] tracking-widest uppercase">Akademik</span>
            </motion.div>

            {/* Badge Status - mb-10 agar renggang ke judul */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-400/20 rounded-full px-5 py-2.5 mb-10"
            >
              <BookOpen size={14} className="text-blue-600 dark:text-blue-400" />
              <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em]">
                Program Unggulan
              </span>
            </motion.div>

            {/* Headline - Leading ditingkatkan ke 1.15 agar tidak rapat antar baris */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[1.15] text-slate-900 dark:text-white mb-12"
            >
              Pendidikan Berkualitas{" "}
              <span className="text-blue-600 dark:text-blue-400">
                untuk Masa Depan
              </span>
            </motion.h1>

            {/* Subheading - mt-10 memberikan jarak ekstra dari judul di atasnya */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-lg md:text-xl text-slate-500 dark:text-slate-400 font-medium leading-loose max-w-2xl mt-10"
            >
              Kami menyediakan program akademik yang komprehensif dengan kurikulum nasional
              berbasis <span className="text-slate-900 dark:text-white font-bold">Merdeka Belajar</span>, 
              didukung tenaga pendidik berpengalaman dan fasilitas modern.
            </motion.p>
          </div>

          {/* KOLOM KANAN */}
          <div className="lg:col-span-5 relative flex justify-end lg:pt-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="w-full max-w-[420px]"
            >
              <div className="relative p-10 md:p-12 rounded-[3.5rem] bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 shadow-2xl shadow-slate-200/50 dark:shadow-none overflow-hidden">
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center text-white mb-10 shadow-xl shadow-blue-600/30">
                    <GraduationCap size={32} />
                  </div>
                  
                  <div className="space-y-8">
                    {[
                      { icon: CheckCircle2, text: "Kurikulum Nasional Terbaru", color: "text-emerald-500" },
                      { icon: Award, text: "Tenaga Pendidik Tersertifikasi", color: "text-blue-500" },
                      { icon: Sparkles, text: "Fasilitas Belajar Modern", color: "text-amber-500" }
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-5 group">
                        <div className={`w-12 h-12 rounded-full bg-slate-50 dark:bg-white/5 flex items-center justify-center ${item.color} transition-colors`}>
                          <item.icon size={20} />
                        </div>
                        <span className="text-base font-bold text-slate-700 dark:text-slate-300 tracking-tight">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}