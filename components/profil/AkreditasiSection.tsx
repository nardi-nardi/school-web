"use client";

import { motion } from "framer-motion";
import { Award, CheckCircle, ExternalLink } from "lucide-react";

const akreditasi = [
  {
    nama: "Akreditasi Unggul",
    lembaga: "BAN-S/M",
    tahun: "2023",
    nilai: "96 / 100",
    desc: "Penilaian mutu sekolah tertinggi dari Badan Akreditasi Nasional.",
    color: "from-blue-500 to-blue-700",
    badge:
      "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-100 dark:border-blue-400/20",
  },
  {
    nama: "Sekolah Adiwiyata",
    lembaga: "Kemendikbud",
    tahun: "2022",
    nilai: "Nasional",
    desc: "Penghargaan sekolah peduli dan berbudaya lingkungan hidup.",
    color: "from-emerald-500 to-emerald-700",
    badge:
      "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-400/20",
  },
  {
    nama: "ISO 9001:2015",
    lembaga: "SGS Indonesia",
    tahun: "2021",
    nilai: "Certified",
    desc: "Standar internasional sistem manajemen mutu pendidikan.",
    color: "from-violet-500 to-violet-700",
    badge:
      "bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-100 dark:border-violet-400/20",
  },
  {
    nama: "Sekolah Penggerak",
    lembaga: "Kemdikbudristek",
    tahun: "2023",
    nilai: "Angkatan 3",
    desc: "Program transformasi sekolah berbasis inovasi pembelajaran.",
    color: "from-orange-500 to-orange-700",
    badge:
      "bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-100 dark:border-orange-400/20",
  },
];

export default function AkreditasiSection() {
  return (
    <section
      id="akreditasi"
      className="pb-24 md:pb-32 bg-white dark:bg-[#020617] transition-colors duration-500"
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8">

        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em] mb-3 block">
            Pengakuan Resmi
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Akreditasi & Sertifikasi
          </h2>

          <div className="w-12 h-1 bg-blue-600 dark:bg-blue-500 mx-auto mt-6 rounded-full" />
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {akreditasi.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
              className="group relative flex flex-col p-7 md:p-8 rounded-[2rem] bg-white dark:bg-white/[0.02] border border-slate-100 dark:border-white/10 shadow-lg shadow-slate-200/50 dark:shadow-none hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2 hover:border-slate-200 dark:hover:border-white/20 transition-all duration-500 overflow-hidden"
            >
              {/* Gradient bar */}
              <div
                className={
                  "absolute top-0 left-0 right-0 h-1 bg-gradient-to-r rounded-t-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 " +
                  item.color
                }
              />

              {/* Icon */}
              <div
                className={
                  "w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300 " +
                  item.color
                }
              >
                <Award size={24} className="text-white" />
              </div>

              {/* Title */}
              <h3 className="font-bold text-slate-900 dark:text-white text-base tracking-tight mb-1">
                {item.nama}
              </h3>

              <span
                className={
                  "self-start text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border mb-3 " +
                  item.badge
                }
              >
                {item.lembaga}
              </span>

              {/* Description */}
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-6 flex-1">
                {item.desc}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100 dark:border-white/5">
                <div className="flex items-center gap-1.5">
                  <CheckCircle size={13} className="text-green-500" />
                  <span className="text-xs font-bold text-green-600 dark:text-green-400">
                    {item.nilai}
                  </span>
                </div>

                <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500">
                  {item.tahun}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 md:mt-16 p-6 md:p-8 rounded-[2rem] bg-slate-50 dark:bg-white/[0.02] border border-slate-100 dark:border-white/10 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
            <p className="font-bold text-slate-900 dark:text-white text-base tracking-tight mb-1">
              Ingin melihat dokumen akreditasi lengkap?
            </p>

            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
              Semua dokumen resmi tersedia dan dapat diunduh secara publik.
            </p>
          </div>

          <a
            href="#"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold transition-all hover:scale-105 shadow-lg shadow-blue-600/20"
          >
            Lihat Dokumen <ExternalLink size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}