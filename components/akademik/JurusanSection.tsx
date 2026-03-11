"use client";

import { motion } from "framer-motion";
import { FlaskConical, BookMarked, Languages, Check } from "lucide-react";

const jurusan = [
  {
    icon: FlaskConical,
    kode: "MIPA",
    nama: "Matematika & Ilmu Pengetahuan Alam",
    singkat: "Jurusan IPA",
    desc: "Mengembangkan kemampuan analitis dan saintifik melalui pembelajaran Matematika, Fisika, Kimia, dan Biologi secara mendalam.",
    mapel: ["Matematika Peminatan", "Fisika", "Kimia", "Biologi"],
    color: "blue",
  },
  {
    icon: BookMarked,
    kode: "IPS",
    nama: "Ilmu Pengetahuan Sosial",
    singkat: "Jurusan IPS",
    desc: "Membangun pemahaman mendalam tentang dinamika sosial, ekonomi, dan budaya melalui kajian ilmu sosial terapan.",
    mapel: ["Ekonomi", "Sosiologi", "Geografi", "Sejarah Peminatan"],
    color: "emerald",
  },
  {
    icon: Languages,
    kode: "IBB",
    nama: "Ilmu Bahasa & Budaya",
    singkat: "Jurusan Bahasa",
    desc: "Mendalami kekayaan bahasa dan sastra Indonesia maupun asing sebagai bekal komunikasi global dan apresiasi budaya.",
    mapel: ["Sastra Indonesia", "Sastra Inggris", "Antropologi", "Bahasa Asing"],
    color: "violet",
  },
];

const colorMap: Record<string, { bg: string; border: string; badge: string; icon: string; check: string }> = {
  blue: {
    bg: "bg-blue-50 dark:bg-blue-500/10",
    border: "border-blue-100 dark:border-blue-400/20",
    badge: "bg-blue-600",
    icon: "text-blue-600 dark:text-blue-400",
    check: "text-blue-600 dark:text-blue-400",
  },
  emerald: {
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    border: "border-emerald-100 dark:border-emerald-400/20",
    badge: "bg-emerald-600",
    icon: "text-emerald-600 dark:text-emerald-400",
    check: "text-emerald-600 dark:text-emerald-400",
  },
  violet: {
    bg: "bg-violet-50 dark:bg-violet-500/10",
    border: "border-violet-100 dark:border-violet-400/20",
    badge: "bg-violet-600",
    icon: "text-violet-600 dark:text-violet-400",
    check: "text-violet-600 dark:text-violet-400",
  },
};

export default function JurusanSection() {
  return (
    <section id="jurusan" className="pb-24 md:pb-32 bg-white dark:bg-[#020617]">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em] mb-3 block">
            Program Studi
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Pilihan Jurusan
          </h2>
          <div className="w-12 h-1 bg-blue-600 dark:bg-blue-500 mx-auto mt-6 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {jurusan.map((j, i) => {
            const c = colorMap[j.color];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group flex flex-col p-7 rounded-[2rem] bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 shadow-xl shadow-slate-200/60 dark:shadow-none hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2 transition-all duration-500"
              >
                {/* Icon + badge */}
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-14 h-14 rounded-2xl ${c.bg} ${c.border} border flex items-center justify-center`}>
                    <j.icon size={24} className={c.icon} />
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-widest text-white px-3 py-1.5 rounded-full ${c.badge}`}>
                    {j.kode}
                  </span>
                </div>

                {/* Text */}
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500 mb-2">
                  {j.singkat}
                </p>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight leading-snug mb-3">
                  {j.nama}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-6">
                  {j.desc}
                </p>

                {/* Mapel */}
                <div className="mt-auto pt-5 border-t border-slate-100 dark:border-white/10 space-y-2">
                  {j.mapel.map((m, mi) => (
                    <div key={mi} className="flex items-center gap-2.5">
                      <Check size={13} className={c.check} />
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">{m}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}