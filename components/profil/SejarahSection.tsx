"use client";

import { motion } from "framer-motion";

const timeline = [
  { year: "1995", title: "Berdiri", desc: "SMAN 1 resmi berdiri dengan 3 kelas dan 120 siswa perdana di bawah naungan Kemendikbud." },
  { year: "2000", title: "Akreditasi A", desc: "Pertama kali meraih akreditasi A dari BAN-S/M dengan nilai tertinggi di kabupaten." },
  { year: "2008", title: "Gedung Baru", desc: "Pembangunan gedung 3 lantai dilengkapi laboratorium sains, komputer, dan perpustakaan modern." },
  { year: "2015", title: "Adiwiyata", desc: "Meraih penghargaan Sekolah Adiwiyata Mandiri tingkat nasional dari Kementerian LH." },
  { year: "2020", title: "Digitalisasi", desc: "Implementasi penuh sistem e-learning dan digitalisasi administrasi sekolah." },
  { year: "2025", title: "30 Tahun", desc: "Tiga dekade melahirkan 5.000+ alumni berprestasi dengan akreditasi Unggul." },
];

export default function SejarahSection() {
  return (
    <section
      id="sejarah"
      className="bg-white dark:bg-[#020617] transition-colors duration-500 pb-24 md:pb-32"
    >
      <div className="w-full max-w-3xl mx-auto px-6 md:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center pt-16 pb-16"
        >
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em] mb-3 block">
            Perjalanan Kami
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Sejarah Sekolah
          </h2>
          <div className="w-12 h-1 bg-blue-600 dark:bg-blue-500 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">

          {/* Garis vertikal — posisi tepat di tengah dot */}
          <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-slate-200 dark:bg-white/10 rounded-full" />

          {timeline.map((item, i) => {
            const isLast = i === timeline.length - 1;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" }}
                className="relative flex gap-6 mb-5 last:mb-0"
              >

                {/* Dot */}
                <div className="relative z-10 shrink-0 mt-[22px]">
                  <div className={`w-[22px] h-[22px] rounded-full border-2 flex items-center justify-center ${
                    isLast
                      ? "bg-blue-600 border-blue-600 shadow-md shadow-blue-600/40"
                      : "bg-white dark:bg-[#020617] border-slate-300 dark:border-white/20"
                  }`}>
                    {isLast && (
                      <div className="w-2 h-2 rounded-full bg-white" />
                    )}
                  </div>
                </div>

                {/* Card */}
                <div className={`flex-1 p-5 md:p-6 rounded-[1.5rem] border transition-all duration-500
                  hover:-translate-y-1 cursor-default
                  ${isLast
                    ? "bg-blue-600 border-blue-500 shadow-xl shadow-blue-600/20"
                    : "bg-white dark:bg-white/[0.02] border-slate-200 dark:border-white/10 shadow-md shadow-slate-200/60 dark:shadow-none hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-200 dark:hover:border-blue-500/20"
                  }`}
                >
                  {/* Year + Title */}
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border ${
                      isLast
                        ? "bg-white/15 border-white/20 text-white"
                        : "bg-blue-50 dark:bg-blue-500/10 border-blue-100 dark:border-blue-400/20 text-blue-600 dark:text-blue-400"
                    }`}>
                      {item.year}
                    </span>
                    <h3 className={`text-base font-bold tracking-tight ${
                      isLast ? "text-white" : "text-slate-900 dark:text-white"
                    }`}>
                      {item.title}
                    </h3>
                  </div>

                  <p className={`text-sm font-medium leading-relaxed ${
                    isLast ? "text-blue-100" : "text-slate-500 dark:text-slate-400"
                  }`}>
                    {item.desc}
                  </p>
                </div>

              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}