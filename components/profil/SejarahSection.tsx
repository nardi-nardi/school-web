"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const timeline = [
  { year: "1995", title: "Berdiri", desc: "SMAN 1 resmi berdiri dengan 3 kelas dan 120 siswa perdana di bawah naungan Kemendikbud.", emoji: "🏫", color: "from-slate-900 to-slate-800" },
  { year: "2000", title: "Akreditasi A", desc: "Pertama kali meraih akreditasi A dari BAN-S/M dengan nilai tertinggi di kabupaten.", emoji: "🏆", color: "from-blue-900 to-blue-800" },
  { year: "2008", title: "Gedung Baru", desc: "Pembangunan gedung 3 lantai dilengkapi laboratorium sains, komputer, dan perpustakaan modern.", emoji: "🏗️", color: "from-violet-900 to-violet-800" },
  { year: "2015", title: "Adiwiyata", desc: "Meraih penghargaan Sekolah Adiwiyata Mandiri tingkat nasional dari Kementerian LH.", emoji: "🌿", color: "from-emerald-900 to-emerald-800" },
  { year: "2020", title: "Digitalisasi", desc: "Implementasi penuh sistem e-learning dan digitalisasi administrasi sekolah.", emoji: "💻", color: "from-cyan-900 to-cyan-800" },
  { year: "2025", title: "30 Tahun", desc: "Tiga dekade melahirkan 5.000+ alumni berprestasi dengan akreditasi Unggul.", emoji: "🎉", color: "from-blue-600 to-blue-500" },
];

function Card({ item, index, total }: { item: typeof timeline[0]; index: number; total: number }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.82, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [12, 0]);

  const isLast = index === total - 1;

  return (
    <div ref={ref} className="flex py-2 h-full">
    <motion.div
        style={{ scale, opacity, y, rotateX, transformPerspective: 1000 }}
        className="w-full h-full"
    >
        <div className={`relative overflow-hidden rounded-[2rem] bg-gradient-to-br ${item.color} p-7 md:p-8 shadow-2xl group hover:-translate-y-2 transition-transform duration-500 h-full min-h-[320px] flex flex-col`}>

          {/* Noise texture overlay */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            }}
          />

          {/* Glowing orb */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none group-hover:scale-150 transition-transform duration-700" />

          {/* Big bg number */}
          <div className="absolute -bottom-3 -right-1 text-[120px] font-black leading-none select-none pointer-events-none text-white/5">
            {String(index + 1).padStart(2, "0")}
          </div>

         <div className="relative z-10 flex flex-col flex-1">

            {/* Top row */}
            <div className="flex items-start justify-between mb-6">
              <span className="text-3xl md:text-4xl">{item.emoji}</span>
              <span className="text-[10px] font-black uppercase tracking-[0.25em] px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white/70">
                {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
            </div>

            {/* Year */}
            <div className="mb-4">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 block mb-1">
                Tahun
              </span>
              <span className="text-4xl md:text-5xl font-black tracking-tighter text-white leading-none">
                {item.year}
              </span>
            </div>

            <div className="w-full h-px bg-white/10 mb-5" />

            {/* Title */}
            <h3 className="text-xl md:text-2xl font-black tracking-tight text-white mb-3 leading-tight">
              {item.title}
            </h3>

            {/* Desc */}
            <p className="text-sm font-medium leading-relaxed text-white/60">
              {item.desc}
            </p>

            {/* Bottom dots */}
          <div className="flex items-center gap-1.5 mt-auto pt-5 border-t border-white/10">
              {timeline.map((_, di) => (
                <div
                  key={di}
                  className={`rounded-full transition-all duration-300 ${
                    di === index
                      ? "w-5 h-1.5 bg-white"
                      : di < index
                      ? "w-1.5 h-1.5 bg-white/30"
                      : "w-1.5 h-1.5 bg-white/10"
                  }`}
                />
              ))}
            </div>

          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function SejarahSection() {
  return (
    <section
      id="sejarah"
      className="bg-white dark:bg-[#020617] transition-colors duration-500 pb-24 md:pb-32"
    >
      <div className="w-full max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center pt-16 pb-4 px-6 md:px-8"
        >
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em] mb-3 block">
            Perjalanan Kami
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Sejarah Sekolah
          </h2>
          <div className="w-12 h-1 bg-blue-600 dark:bg-blue-500 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Cards grid */}
       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mt-12 px-6 md:px-8 items-stretch">
          {timeline.map((item, i) => (
            <Card key={i} item={item} index={i} total={timeline.length} />
          ))}
        </div>

      </div>
    </section>
  );
}