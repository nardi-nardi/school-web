"use client";

import { motion } from "framer-motion";
import { MapPin, Award, HandHeart, ArrowRightLeft } from "lucide-react";

const jalur = [
  {
    icon: MapPin,
    nama: "Jalur Zonasi",
    kuota: "50%",
    desc: "Diperuntukkan bagi calon peserta didik yang berdomisili dalam zona wilayah yang telah ditetapkan.",
    syarat: ["KK minimal 1 tahun", "Jarak rumah ke sekolah", "Usia maksimal 21 tahun"],
    color: "blue",
  },
  {
    icon: Award,
    nama: "Jalur Prestasi",
    kuota: "30%",
    desc: "Diperuntukkan bagi calon peserta didik yang memiliki prestasi akademik maupun non-akademik.",
    syarat: ["Nilai rapor 5 semester", "Sertifikat prestasi", "Rekomendasi sekolah asal"],
    color: "amber",
  },
  {
    icon: HandHeart,
    nama: "Jalur Afirmasi",
    kuota: "15%",
    desc: "Diperuntukkan bagi calon peserta didik dari keluarga tidak mampu secara ekonomi.",
    syarat: ["Kartu KIP/PKH", "SKTM dari kelurahan", "KK dan KTP orang tua"],
    color: "emerald",
  },
  {
    icon: ArrowRightLeft,
    nama: "Jalur Mutasi",
    kuota: "5%",
    desc: "Diperuntukkan bagi calon peserta didik yang mengikuti perpindahan tugas orang tua.",
    syarat: ["Surat tugas orang tua", "Surat pindah sekolah", "Rapor sekolah asal"],
    color: "violet",
  },
];

const colorMap: Record<string, { bg: string; border: string; icon: string; badge: string; badgeText: string; check: string }> = {
  blue: {
    bg: "bg-blue-50 dark:bg-blue-500/10",
    border: "border-blue-100 dark:border-blue-400/20",
    icon: "text-blue-600 dark:text-blue-400",
    badge: "bg-blue-600",
    badgeText: "text-white",
    check: "text-blue-500",
  },
  amber: {
    bg: "bg-amber-50 dark:bg-amber-500/10",
    border: "border-amber-100 dark:border-amber-400/20",
    icon: "text-amber-600 dark:text-amber-400",
    badge: "bg-amber-500",
    badgeText: "text-white",
    check: "text-amber-500",
  },
  emerald: {
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    border: "border-emerald-100 dark:border-emerald-400/20",
    icon: "text-emerald-600 dark:text-emerald-400",
    badge: "bg-emerald-600",
    badgeText: "text-white",
    check: "text-emerald-500",
  },
  violet: {
    bg: "bg-violet-50 dark:bg-violet-500/10",
    border: "border-violet-100 dark:border-violet-400/20",
    icon: "text-violet-600 dark:text-violet-400",
    badge: "bg-violet-600",
    badgeText: "text-white",
    check: "text-violet-500",
  },
};

export default function JalurSection() {
  return (
    <section id="jalur" className="pb-24 md:pb-32 bg-white dark:bg-[#020617]">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8 pt-20">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em] mb-3 block">
            Penerimaan
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Jalur Masuk
          </h2>
          <div className="w-12 h-1 bg-blue-600 dark:bg-blue-500 mx-auto mt-6 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {jalur.map((j, i) => {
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
                {/* Icon + kuota */}
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-14 h-14 rounded-2xl ${c.bg} ${c.border} border flex items-center justify-center`}>
                    <j.icon size={24} className={c.icon} />
                  </div>
                  <span className={`text-[11px] font-black px-3 py-1.5 rounded-full ${c.badge} ${c.badgeText}`}>
                    {j.kuota}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight mb-3">
                  {j.nama}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-6">
                  {j.desc}
                </p>

                {/* Syarat */}
                <div className="mt-auto pt-5 border-t border-slate-100 dark:border-white/10 space-y-2">
                  {j.syarat.map((s, si) => (
                    <div key={si} className="flex items-center gap-2.5">
                      <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${c.badge}`} />
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">{s}</span>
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