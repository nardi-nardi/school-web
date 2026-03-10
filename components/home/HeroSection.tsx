"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Sparkles, ArrowDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative flex items-center justify-center overflow-hidden bg-white dark:bg-[#020617] transition-colors duration-500 py-10 md:py-16">
      
      {/* Background Blobs */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-blue-400/20 dark:bg-blue-600/20 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-400/20 backdrop-blur-md rounded-full px-5 py-2 text-blue-600 dark:text-blue-300 text-xs font-bold tracking-wider uppercase mb-6"
        >
          <Sparkles size={14} />
          Penerimaan Siswa Baru 2025/2026
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter text-slate-900 dark:text-white mb-6 leading-[1.1]"
        >
          Masa Depan <br />
          <span className="bg-gradient-to-b from-blue-600 to-blue-900 dark:from-blue-200 dark:to-blue-500 bg-clip-text text-transparent">
            Dimulai Dari Sini.
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-slate-600 dark:text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed font-medium"
        >
          Membentuk pemimpin masa depan dengan kurikulum berbasis teknologi 
          dan penguatan karakter yang unggul.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-7 rounded-2xl text-lg font-bold shadow-xl shadow-blue-600/20">
            Daftar Sekarang <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button variant="outline" size="lg" className="border-slate-200 dark:border-white/10 text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-white/5 px-10 py-7 rounded-2xl text-lg font-semibold backdrop-blur-sm">
            <Play className="mr-2 w-5 h-5 fill-current" /> Video Profil
          </Button>
        </motion.div>

        {/* Scroll Animation Arrow - HANYA BAGIAN INI YANG DIUBAH */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-20 md:mt-24 flex justify-center" // <- margin diperbesar ke mt-20 agar turun menjauhi tombol
        >
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ 
              duration: 2, // Animasi diperlambat sedikit
              repeat: Infinity, 
              ease: "easeInOut" // Gerakan lebih mulus tanpa patah-patah
            }}
          >
            {/* Hapus animate-bounce dari className */}
            <ArrowDown className="w-8 h-8 text-blue-600/70 dark:text-blue-400/70" /> 
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}