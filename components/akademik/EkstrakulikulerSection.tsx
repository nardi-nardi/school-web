"use client";

import { motion } from "framer-motion";
import { Music, Trophy, Code, Mic, Brush, Camera, BookOpen, Dumbbell } from "lucide-react";

const ekskul = [
  { icon: Trophy, nama: "Paskibra", kategori: "Bela Negara", hari: "Jumat" },
  { icon: Music, nama: "Marching Band", kategori: "Seni Musik", hari: "Sabtu" },
  { icon: Code, nama: "Coding Club", kategori: "Teknologi", hari: "Rabu" },
  { icon: Mic, nama: "English Debate", kategori: "Bahasa", hari: "Kamis" },
  { icon: Brush, nama: "Seni Rupa", kategori: "Seni Budaya", hari: "Sabtu" },
  { icon: Camera, nama: "Fotografi", kategori: "Kreatif", hari: "Jumat" },
  { icon: BookOpen, nama: "KIR", kategori: "Ilmiah", hari: "Rabu" },
  { icon: Dumbbell, nama: "Olahraga Prestasi", kategori: "Olahraga", hari: "Selasa" },
];

export default function EkstrakurikulerSection() {
  return (
    <section id="ekstrakurikuler" className="pb-24 md:pb-32 bg-white dark:bg-[#020617]">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8 pt-20">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em] mb-3 block">
            Non-Akademik
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Ekstrakurikuler
          </h2>
          <div className="w-12 h-1 bg-blue-600 dark:bg-blue-500 mx-auto mt-6 rounded-full" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          {ekskul.map((e, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.4 }}
              className="group flex flex-col items-center text-center p-6 rounded-[1.75rem] bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 shadow-lg shadow-slate-200/60 dark:shadow-none hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1.5 hover:border-blue-200 dark:hover:border-blue-500/20 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-400/20 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:border-blue-600 transition-all duration-300">
                <e.icon size={20} className="text-blue-600 dark:text-blue-400 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight mb-1">
                {e.nama}
              </h3>
              <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 mb-3">
                {e.kategori}
              </p>
              <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400">
                {e.hari}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}