"use client";

import { motion } from "framer-motion";
import { Eye, Target, Sparkles } from "lucide-react";

const misi = [
  "Menyelenggarakan pembelajaran berkualitas berbasis kurikulum nasional dan penguatan karakter.",
  "Mengembangkan potensi siswa melalui program akademik dan non-akademik yang terstruktur.",
  "Membangun lingkungan belajar yang inklusif, aman, inovatif, dan menyenangkan.",
  "Menjalin kemitraan aktif dengan orang tua, masyarakat, dan dunia kerja.",
  "Menghasilkan lulusan siap bersaing di tingkat nasional dan internasional.",
];

const nilai = [
  { icon: "🎯", label: "Integritas", from: "from-rose-400", to: "to-pink-600", lightBg: "bg-rose-50", lightBorder: "border-rose-100", lightText: "text-rose-700" },
  { icon: "💡", label: "Inovasi", from: "from-amber-400", to: "to-orange-500", lightBg: "bg-amber-50", lightBorder: "border-amber-100", lightText: "text-amber-700" },
  { icon: "🤝", label: "Kolaborasi", from: "from-blue-400", to: "to-indigo-600", lightBg: "bg-blue-50", lightBorder: "border-blue-100", lightText: "text-blue-700" },
  { icon: "🌱", label: "Pertumbuhan", from: "from-emerald-400", to: "to-teal-600", lightBg: "bg-emerald-50", lightBorder: "border-emerald-100", lightText: "text-emerald-700" },
  { icon: "⭐", label: "Keunggulan", from: "from-violet-400", to: "to-purple-600", lightBg: "bg-violet-50", lightBorder: "border-violet-100", lightText: "text-violet-700" },
  { icon: "❤️", label: "Kepedulian", from: "from-pink-400", to: "to-rose-600", lightBg: "bg-pink-50", lightBorder: "border-pink-100", lightText: "text-pink-700" },
];

export default function VisiMisiSection() {
  return (
    <section id="visi-misi" className="pb-24 md:pb-32 bg-white dark:bg-[#020617] transition-colors duration-500">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8">

        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em] mb-3 block">
            Arah & Tujuan
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Visi & Misi
          </h2>
          <div className="w-12 h-1 bg-blue-600 dark:bg-blue-500 mx-auto mt-6 rounded-full" />
        </div>

        <div className="max-w-3xl mx-auto space-y-5 mb-16 md:mb-20">

          {/* VISI */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative overflow-hidden rounded-[2rem] p-8 md:p-10 shadow-2xl shadow-blue-500/20"
            style={{
              background: "linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 30%, #7c3aed 65%, #4f46e5 100%)",
            }}
          >
            {/* Mesh orbs */}
            <div className="absolute top-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-56 h-56 bg-purple-400/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-blue-300/10 rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

            {/* Grid pattern */}
            <div
              className="absolute inset-0 opacity-[0.06] pointer-events-none"
              style={{
                backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />

            <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
              <div className="shrink-0 w-14 h-14 bg-white/15 border border-white/25 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <Eye size={24} className="text-white" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-200/80 mb-3 block">
                  Visi Sekolah
                </span>
                <p className="text-white text-lg md:text-xl font-semibold leading-relaxed">
                  "Menjadi sekolah unggul yang melahirkan generasi{" "}
                  <span className="font-black text-yellow-300 drop-shadow-sm">
                    beriman, berilmu, berkarakter
                  </span>
                  , dan berdaya saing global."
                </p>
              </div>
            </div>
          </motion.div>

          {/* MISI */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="relative overflow-hidden rounded-[2rem] p-8 md:p-10
              bg-slate-50 dark:bg-white/[0.03]
              border border-slate-200 dark:border-white/10
              shadow-xl shadow-slate-200/80 dark:shadow-none"
          >
            {/* Light mode decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-100/60 to-transparent dark:from-blue-500/5 rounded-full blur-3xl pointer-events-none translate-x-1/3 -translate-y-1/3" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-violet-100/40 to-transparent dark:from-violet-500/5 rounded-full blur-3xl pointer-events-none -translate-x-1/3 translate-y-1/3" />

            {/* Dot pattern */}
            <div
              className="absolute inset-0 opacity-[0.4] dark:opacity-[0.03] pointer-events-none"
              style={{
                backgroundImage: "radial-gradient(circle, #94a3b8 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />

            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-blue-600/30">
                  <Target size={24} className="text-white" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500 block mb-1">
                    Misi Sekolah
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                    Lima Pilar Komitmen Kami
                  </h3>
                </div>
              </div>

              <div className="space-y-2">
                {misi.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="group flex items-start gap-4 p-4 rounded-2xl
                      hover:bg-blue-50 dark:hover:bg-white/5
                      border border-transparent hover:border-blue-100 dark:hover:border-white/10
                      transition-all duration-300"
                  >
                    <span className="shrink-0 w-7 h-7 rounded-xl bg-blue-600 flex items-center justify-center text-[11px] font-black text-white mt-0.5 shadow-md shadow-blue-600/30">
                      {i + 1}
                    </span>
                    <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                      {item}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>

        {/* NILAI-NILAI */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <div className="text-center mb-8">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500 flex items-center justify-center gap-2">
              <Sparkles size={12} className="text-blue-500" />
              Nilai-Nilai Kami
              <Sparkles size={12} className="text-blue-500" />
            </span>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-3 md:gap-4">
            {nilai.map((n, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                className="group relative"
              >
                {/* Light mode card */}
                <div className={`relative overflow-hidden flex flex-col items-center gap-3 p-4 md:p-5 rounded-[1.5rem] border
                  hover:-translate-y-2 hover:shadow-xl transition-all duration-300 cursor-default
                  ${n.lightBg} ${n.lightBorder}
                  dark:hidden`}
                >
                  <span className="text-2xl group-hover:scale-110 transition-transform duration-300">{n.icon}</span>
                  <span className={`text-[11px] font-bold tracking-wide text-center leading-tight ${n.lightText}`}>{n.label}</span>
                </div>

                {/* Dark mode card */}
                <div className={`relative overflow-hidden hidden dark:flex flex-col items-center gap-3 p-4 md:p-5 rounded-[1.5rem]
                  bg-gradient-to-br ${n.from} ${n.to}
                  hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 cursor-default shadow-lg`}
                >
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-white/10 rounded-full blur-xl pointer-events-none group-hover:scale-150 transition-transform duration-500" />
                  <span className="text-2xl group-hover:scale-110 transition-transform duration-300 relative z-10">{n.icon}</span>
                  <span className="text-[11px] font-bold text-white/90 tracking-wide text-center leading-tight relative z-10">{n.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}