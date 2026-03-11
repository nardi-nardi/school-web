"use client";

import { motion } from "framer-motion";
import { Layers, GraduationCap, Puzzle, Globe } from "lucide-react";

const fitur = [
  {
    icon: Layers,
    title: "Kurikulum Merdeka",
    desc: "Implementasi penuh Kurikulum Merdeka dengan pendekatan pembelajaran berbasis proyek (Project Based Learning).",
  },
  {
    icon: GraduationCap,
    title: "Guru Berpengalaman",
    desc: "Tenaga pendidik bersertifikat dengan rata-rata pengalaman mengajar lebih dari 10 tahun di bidangnya.",
  },
  {
    icon: Puzzle,
    title: "Pembelajaran Aktif",
    desc: "Metode pembelajaran student-centered yang mendorong kreativitas, kolaborasi, dan kemampuan berpikir kritis.",
  },
  {
    icon: Globe,
    title: "Wawasan Global",
    desc: "Program pertukaran pelajar dan kerjasama dengan institusi pendidikan nasional dan internasional.",
  },
];

const mapelUnggulan = [
  "Matematika", "Fisika", "Kimia", "Biologi",
  "Bahasa Inggris", "Informatika", "Ekonomi", "Sosiologi",
  "Sejarah", "Pendidikan Pancasila", "PJOK", "Seni Budaya",
];

export default function KurikulumSection() {
  return (
    <section id="kurikulum" className="pb-24 md:pb-32 bg-slate-50 dark:bg-white/[0.01]">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8 pt-20">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em] mb-3 block">
            Kurikulum
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Merdeka Belajar
          </h2>
          <div className="w-12 h-1 bg-blue-600 dark:bg-blue-500 mx-auto mt-6 rounded-full" />
        </div>

        {/* Fitur grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-16">
          {fitur.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="flex gap-5 p-6 rounded-[1.75rem] bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 shadow-lg shadow-slate-200/60 dark:shadow-none hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="shrink-0 w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-400/20 flex items-center justify-center">
                <f.icon size={20} className="text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight mb-1.5">
                  {f.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                  {f.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mapel unggulan */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-8 rounded-[2rem] bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 shadow-xl shadow-slate-200/60 dark:shadow-none"
        >
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500 mb-6">
            Mata Pelajaran
          </p>
          <div className="flex flex-wrap gap-2.5">
            {mapelUnggulan.map((m, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.3 }}
                className="text-xs font-bold px-4 py-2 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 dark:hover:bg-blue-500/10 dark:hover:border-blue-400/20 dark:hover:text-blue-400 transition-all duration-300 cursor-default"
              >
                {m}
              </motion.span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}