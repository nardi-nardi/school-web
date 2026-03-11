"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { GraduationCap } from "lucide-react";

const alumni = [
  {
    nama: "Dr. Arif Wibowo",
    angkatan: "Angkatan 2005",
    profesi: "Dokter Spesialis",
    institusi: "RSCM Jakarta",
    foto: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
  },
  {
    nama: "Ir. Sinta Maharani",
    angkatan: "Angkatan 2008",
    profesi: "Software Engineer",
    institusi: "Google Indonesia",
    foto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face",
  },
  {
    nama: "Ahmad Fauzan, M.Sc.",
    angkatan: "Angkatan 2010",
    profesi: "Peneliti",
    institusi: "BRIN",
    foto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
  },
  {
    nama: "Rina Kusuma, S.H.",
    angkatan: "Angkatan 2012",
    profesi: "Pengacara",
    institusi: "Mahkamah Agung",
    foto: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
  },
];

export default function AlumniSection() {
  return (
    <section id="alumni" className="pb-24 md:pb-32 bg-slate-50 dark:bg-white/[0.01]">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8 pt-20">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em] mb-3 block">
            Kebanggaan Kami
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Alumni Berprestasi
          </h2>
          <div className="w-12 h-1 bg-blue-600 dark:bg-blue-500 mx-auto mt-6 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {alumni.map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group flex flex-col items-center text-center p-7 rounded-[2rem] bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 shadow-xl shadow-slate-200/60 dark:shadow-none hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2 transition-all duration-500"
            >
              {/* Foto */}
              <div className="relative mb-5">
                <div className="p-[3px] rounded-2xl bg-gradient-to-br from-blue-400/40 to-slate-200/40 dark:to-white/10 shadow-lg">
                  <div className="w-20 h-20 rounded-[14px] overflow-hidden">
                    <Image
                      src={a.foto}
                      alt={a.nama}
                      width={80}
                      height={80}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>
                <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-xl bg-blue-600 border-2 border-white dark:border-[#020617] flex items-center justify-center shadow-md">
                  <GraduationCap size={14} className="text-white" />
                </div>
              </div>

              {/* Info */}
              <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2">
                {a.angkatan}
              </span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight leading-snug mb-1">
                {a.nama}
              </h3>
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-1">
                {a.profesi}
              </p>
              <p className="text-xs font-bold text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-3 py-1 rounded-full mt-2">
                {a.institusi}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}