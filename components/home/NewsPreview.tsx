"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Calendar, ArrowRight, Award, Activity, BookOpen } from "lucide-react";

const news = [
  {
    id: 1,
    category: "Prestasi",
    title: "Siswa SMAN 1 Raih Medali Emas OSN Matematika Tingkat Nasional",
    excerpt: "Keberhasilan ini merupakan hasil kerja keras selama 6 bulan pembinaan intensif bersama tim guru matematika.",
    date: "8 Mar 2026",
    icon: Award,
  },
  {
    id: 2,
    category: "Kegiatan",
    title: "Peringatan Hari Pahlawan: Upacara dan Pentas Seni Budaya 2025",
    excerpt: "Ratusan siswa mengikuti upacara bendera dan menampilkan berbagai pertunjukan seni dalam rangka Hari Pahlawan.",
    date: "10 Nov 2025",
    icon: Activity,
  },
  {
    id: 3,
    category: "Akademik",
    title: "Launching Program Kelas Unggulan STEM Tahun Ajaran 2026",
    excerpt: "Program baru ini dirancang untuk mempersiapkan siswa menghadapi tantangan era digital dengan kurikulum berbasis sains dan teknologi.",
    date: "1 Mar 2026",
    icon: BookOpen,
  },
];

export default function NewsPreview() {
  return (
    <section className="pb-24 md:pb-32 bg-white dark:bg-[#020617] transition-colors duration-500 relative z-10">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8">

        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em] mb-3 block">
            Kabar Terbaru
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Berita & Kegiatan
          </h2>
          <div className="w-12 h-1 bg-blue-600 dark:bg-blue-500 mx-auto mt-6 rounded-full" />
        </div>

        {/* News Grid */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {news.map((item, i) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
              className="group relative flex flex-col p-6 md:p-8 rounded-[2rem] bg-white dark:bg-white/[0.02] border border-slate-100 dark:border-white/10 shadow-lg shadow-slate-200/50 dark:shadow-none hover:shadow-2xl hover:shadow-blue-500/10 dark:hover:shadow-blue-500/5 hover:-translate-y-2 transition-all duration-500"
            >
              
              {/* Image Placeholder Elegan */}
              <div className="relative w-full h-48 mb-6 rounded-[1.5rem] overflow-hidden bg-slate-50 dark:bg-white/[0.03] border border-slate-100 dark:border-white/5 flex items-center justify-center group-hover:border-blue-500/30 transition-colors duration-500">
                <item.icon size={48} strokeWidth={1} className="text-slate-300 dark:text-slate-600 group-hover:text-blue-500 dark:group-hover:text-blue-400 group-hover:scale-110 transition-all duration-500" />
                
                {/* Badge Kategori */}
                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-white/80 dark:bg-[#020617]/80 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest text-slate-900 dark:text-white shadow-sm border border-slate-200/50 dark:border-white/10">
                  {item.category}
                </div>
              </div>

              {/* Teks Konten */}
              <div className="flex flex-col flex-1">
                
                {/* Meta Date */}
                <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400 dark:text-slate-500 mb-4 uppercase tracking-wider">
                  <Calendar size={14} strokeWidth={2} />
                  {item.date}
                </div>

                {/* Title (line-clamp-2 DIHAPUS DI SINI) */}
                <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-3 leading-[1.4] group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors tracking-tight">
                  {item.title}
                </h3>
                
                {/* Excerpt (Catatan: ini masih pakai line-clamp-3 agar deskripsi tidak terlalu panjang ke bawah) */}
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-8 font-medium line-clamp-3">
                  {item.excerpt}
                </p>

                {/* Link "Baca Selengkapnya" */}
                <Link
                  href={`/berita/${item.id}`}
                  className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400"
                >
                  Baca Selengkapnya 
                  <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
                
              </div>
            </motion.article>
          ))}
        </div>

        {/* Tombol Lihat Semua */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 flex justify-center"
        >
          <Link
            href="/berita"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-slate-200 dark:border-white/10 text-sm font-bold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-white/5 transition-all hover:scale-105"
          >
            Lihat Semua Berita <ArrowRight size={16} />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}