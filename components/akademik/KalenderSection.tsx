"use client";

import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";

const kalender = [
  { bulan: "Juli", kegiatan: "Masa Pengenalan Lingkungan Sekolah (MPLS)", tipe: "kegiatan" },
  { bulan: "Agustus", kegiatan: "Peringatan HUT RI & Penilaian Harian 1", tipe: "penilaian" },
  { bulan: "September", kegiatan: "Penilaian Tengah Semester (PTS) Ganjil", tipe: "penilaian" },
  { bulan: "Oktober", kegiatan: "Pekan Olahraga & Seni (Porseni)", tipe: "kegiatan" },
  { bulan: "November", kegiatan: "Penilaian Harian 2 & Persiapan PAS", tipe: "penilaian" },
  { bulan: "Desember", kegiatan: "Penilaian Akhir Semester (PAS) Ganjil", tipe: "penilaian" },
  { bulan: "Januari", kegiatan: "Awal Semester Genap & Penerimaan Rapor", tipe: "kegiatan" },
  { bulan: "Februari", kegiatan: "Penilaian Tengah Semester (PTS) Genap", tipe: "penilaian" },
  { bulan: "Maret", kegiatan: "Ujian Sekolah Kelas XII", tipe: "ujian" },
  { bulan: "April", kegiatan: "Ujian Nasional / Asesmen Nasional", tipe: "ujian" },
  { bulan: "Mei", kegiatan: "Penilaian Akhir Tahun (PAT)", tipe: "penilaian" },
  { bulan: "Juni", kegiatan: "Pengumuman Kelulusan & Penerimaan Rapor", tipe: "kegiatan" },
];

const tipeColor: Record<string, { dot: string; badge: string; badgeText: string }> = {
  kegiatan: {
    dot: "bg-blue-500",
    badge: "bg-blue-50 dark:bg-blue-500/10 border-blue-100 dark:border-blue-400/20",
    badgeText: "text-blue-600 dark:text-blue-400",
  },
  penilaian: {
    dot: "bg-amber-500",
    badge: "bg-amber-50 dark:bg-amber-500/10 border-amber-100 dark:border-amber-400/20",
    badgeText: "text-amber-600 dark:text-amber-400",
  },
  ujian: {
    dot: "bg-rose-500",
    badge: "bg-rose-50 dark:bg-rose-500/10 border-rose-100 dark:border-rose-400/20",
    badgeText: "text-rose-600 dark:text-rose-400",
  },
};

export default function KalenderSection() {
  return (
    <section id="kalender" className="pb-24 md:pb-32 bg-slate-50 dark:bg-white/[0.01]">
      <div className="w-full max-w-3xl mx-auto px-6 md:px-8 pt-20">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em] mb-3 block">
            Jadwal Tahunan
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Kalender Akademik
          </h2>
          <div className="w-12 h-1 bg-blue-600 dark:bg-blue-500 mx-auto mt-6 rounded-full" />
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-5 mb-10 flex-wrap">
          {Object.entries(tipeColor).map(([key, val]) => (
            <div key={key} className="flex items-center gap-2">
              <div className={"w-2 h-2 rounded-full " + val.dot} />
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 capitalize">{key}</span>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-slate-200 dark:bg-white/10 rounded-full" />

          {kalender.map((item, i) => {
            const c = tipeColor[item.tipe];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="relative flex gap-6 mb-4 last:mb-0"
              >
                {/* Dot */}
                <div className="relative z-10 shrink-0 mt-[18px]">
                  <div className={"w-[22px] h-[22px] rounded-full border-2 border-white dark:border-[#020617] shadow-sm " + c.dot} />
                </div>

                {/* Card */}
                <div className="flex-1 flex items-center justify-between gap-4 p-4 rounded-[1.25rem] bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 shadow-md shadow-slate-200/60 dark:shadow-none hover:shadow-lg hover:shadow-blue-500/10 hover:border-blue-200 dark:hover:border-blue-500/20 transition-all duration-300">
                  <div className="flex items-center gap-3">
                    <CalendarDays size={15} className="text-slate-400 dark:text-slate-500 shrink-0" />
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-0.5">
                        {item.bulan}
                      </p>
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 leading-snug">
                        {item.kegiatan}
                      </p>
                    </div>
                  </div>
                  <span className={"shrink-0 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border " + c.badge + " " + c.badgeText}>
                    {item.tipe}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}