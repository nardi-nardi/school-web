"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { beritaList } from "@/data/berita";


export default function BeritaRelated({ currentSlug, kategori }: { currentSlug: string; kategori: string }) {
  const related = beritaList
    .filter((b) => b.slug !== currentSlug && b.kategori === kategori)
    .slice(0, 3);

  if (related.length === 0) return null;

  return (
    <section className="pb-24 md:pb-32 bg-white dark:bg-[#020617]">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8">

        <div className="mb-10">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em] mb-3 block">
            Baca Juga
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Berita Terkait
          </h2>
          <div className="w-12 h-1 bg-blue-600 mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {related.map((b, i) => (
            <motion.div
              key={b.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
            >
              <Link
                href={`/berita/${b.slug}`}
                className="group flex flex-col h-full rounded-[2rem] bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 shadow-xl shadow-slate-200/60 dark:shadow-none hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2 transition-all duration-500 overflow-hidden"
              >
                <div className="relative h-40 overflow-hidden">
                  <div className={`absolute inset-0 ${b.gradientBg} opacity-60`} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <b.icon size={40} className="text-white/30" />
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className={`text-[10px] font-black uppercase tracking-widest text-white px-3 py-1.5 rounded-full ${b.badgeBg}`}>
                      {b.kategori}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col flex-1 p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                      <Calendar size={11} />
                      {b.tanggal}
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                      <Clock size={11} />
                      {b.readTime}
                    </div>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight leading-snug mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                    {b.judul}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 mt-auto">
                    Baca Selengkapnya
                    <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}