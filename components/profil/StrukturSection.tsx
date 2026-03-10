"use client";

import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import Image from "next/image";

const pimpinan = {
  jabatan: "Kepala Sekolah",
  nama: "Dr. Budi Santoso, M.Pd.",
  mapel: "Manajemen Pendidikan",
  email: "kepsek@sman1.sch.id",
  phone: "+62 812 0000 0001",
  foto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
};

const wakil = [
  {
    jabatan: "Wakil Bid. Kurikulum",
    nama: "Siti Rahayu, S.Pd.",
    mapel: "Matematika",
    foto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face",
    color: "from-violet-500 to-violet-700",
  },
  {
    jabatan: "Wakil Bid. Kesiswaan",
    nama: "Ahmad Fauzi, M.Si.",
    mapel: "Biologi",
    foto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
    color: "from-emerald-500 to-emerald-700",
  },
  {
    jabatan: "Wakil Bid. Sarana",
    nama: "Dewi Lestari, S.T.",
    mapel: "Fisika",
    foto: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
    color: "from-orange-500 to-orange-700",
  },
  {
    jabatan: "Wakil Bid. Humas",
    nama: "Rudi Hartono, M.Pd.",
    mapel: "Sosiologi",
    foto: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
    color: "from-cyan-500 to-cyan-700",
  },
  {
    jabatan: "Kepala Tata Usaha",
    nama: "Ani Wijayanti, S.E.",
    mapel: "Administrasi",
    foto: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face",
    color: "from-rose-500 to-rose-700",
  },
];

export default function StrukturSection() {
  return (
    <section id="struktur" className="pb-24 md:pb-32 bg-white dark:bg-[#020617] transition-colors duration-500">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8">

        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em] mb-3 block">
            Tim Kepemimpinan
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Struktur Organisasi
          </h2>
          <div className="w-12 h-1 bg-blue-600 dark:bg-blue-500 mx-auto mt-6 rounded-full" />
        </div>

        {/* Kepala Sekolah */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-6"
        >
          <div className="relative w-full max-w-lg overflow-hidden rounded-[2rem] p-8 bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/15 shadow-2xl shadow-slate-300/60 dark:shadow-black/40">

            <div className="relative z-10 flex items-center gap-6">
              {/* Foto */}
              <div className="shrink-0 p-[3px] rounded-2xl bg-gradient-to-br from-blue-400/40 to-violet-400/20 shadow-lg">
                <div className="w-20 h-20 rounded-[14px] overflow-hidden">
                  <Image
                    src={pimpinan.foto}
                    alt={pimpinan.nama}
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.25em] bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-400/20 rounded-full px-3 py-1 text-blue-600 dark:text-blue-400 mb-2">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                  {pimpinan.jabatan}
                </span>
                <p className="font-black text-slate-900 dark:text-white text-xl leading-tight tracking-tight">
                  {pimpinan.nama}
                </p>
                <p className="text-sm text-slate-400 dark:text-slate-500 font-semibold mt-1">
                  {pimpinan.mapel}
                </p>
              </div>
            </div>

            {/* Kontak */}
            <div className="relative z-10 mt-6 pt-5 border-t border-slate-100 dark:border-white/10 flex flex-col sm:flex-row gap-3">
              <a
                href={"mailto:" + pimpinan.email}
                className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-white transition-colors font-semibold"
              >
                <Mail size={13} /> {pimpinan.email}
              </a>
            <a  
                href={"tel:" + pimpinan.phone}
                className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-white transition-colors font-semibold"
              >
                <Phone size={13} /> {pimpinan.phone}
              </a>
            </div>
          </div>
        </motion.div>

        {/* Connector */}
        <div className="flex justify-center mb-8">
          <div className="flex flex-col items-center">
            <div className="w-0.5 h-10 bg-slate-300 dark:bg-white/20" />
            <div className="w-64 h-0.5 bg-slate-300 dark:bg-white/20" />
          </div>
        </div>

        {/* Wakil & Staff */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5">
          {wakil.map((person, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="group flex flex-col items-center text-center p-6 rounded-[1.75rem] bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/15 shadow-xl shadow-slate-300/60 dark:shadow-black/40 hover:shadow-2xl hover:shadow-blue-500/15 hover:-translate-y-1.5 transition-all duration-500"
            >
              <div className="relative mb-4">
                <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src={person.foto}
                    alt={person.nama}
                    width={64}
                    height={64}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className={"absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-gradient-to-br border-2 border-white dark:border-[#020617] " + person.color} />
              </div>

              <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2 leading-tight px-1">
                {person.jabatan}
              </span>
              <p className="text-sm font-bold text-slate-900 dark:text-white tracking-tight leading-snug mb-1">
                {person.nama}
              </p>
              <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                {person.mapel}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs text-slate-400 dark:text-slate-600 font-medium mt-10"
        >
          * Foto dapat diganti dengan foto asli masing-masing personil
        </motion.p>

      </div>
    </section>
  );
}