"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Medal, Award } from "lucide-react";

type Tingkat = "Internasional" | "Nasional" | "Provinsi" | "Kabupaten";
type Kategori = "Akademik" | "Olahraga" | "Seni" | "Teknologi" | "Lainnya";

interface Prestasi {
  judul: string;
  siswa: string;
  tahun: string;
  tingkat: Tingkat;
  kategori: Kategori;
  juara: string;
}

const prestasi: Prestasi[] = [
  { judul: "Olimpiade Matematika", siswa: "Andi Pratama", tahun: "2024", tingkat: "Nasional", kategori: "Akademik", juara: "Juara 1" },
  { judul: "Lomba Karya Ilmiah Remaja", siswa: "Sari Dewi", tahun: "2024", tingkat: "Nasional", kategori: "Akademik", juara: "Juara 2" },
  { judul: "Kejuaraan Bulu Tangkis", siswa: "Raka Putra", tahun: "2024", tingkat: "Provinsi", kategori: "Olahraga", juara: "Juara 1" },
  { judul: "Festival Seni Pelajar", siswa: "Ayu Lestari", tahun: "2024", tingkat: "Provinsi", kategori: "Seni", juara: "Juara 1" },
  { judul: "Kompetisi Robotika Nasional", siswa: "Tim Robotika", tahun: "2023", tingkat: "Nasional", kategori: "Teknologi", juara: "Juara 3" },
  { judul: "International Science Olympiad", siswa: "Budi Santoso", tahun: "2023", tingkat: "Internasional", kategori: "Akademik", juara: "Silver Medal" },
  { judul: "Lomba Debat Bahasa Inggris", siswa: "Citra Maharani", tahun: "2023", tingkat: "Nasional", kategori: "Akademik", juara: "Juara 2" },
  { judul: "Kejuaraan Renang Pelajar", siswa: "Doni Saputra", tahun: "2023", tingkat: "Provinsi", kategori: "Olahraga", juara: "Juara 1" },
  { judul: "Lomba Desain Grafis", siswa: "Eka Putri", tahun: "2023", tingkat: "Nasional", kategori: "Teknologi", juara: "Juara 2" },
  { judul: "Olimpiade Fisika", siswa: "Fajar Nugroho", tahun: "2022", tingkat: "Nasional", kategori: "Akademik", juara: "Juara 1" },
  { judul: "Pertandingan Sepak Bola Pelajar", siswa: "Tim Sepak Bola", tahun: "2022", tingkat: "Kabupaten", kategori: "Olahraga", juara: "Juara 1" },
  { judul: "Pentas Seni Tingkat Nasional", siswa: "Grup Tari", tahun: "2022", tingkat: "Nasional", kategori: "Seni", juara: "Juara 2" },
];

const kategoriList = ["Semua", "Akademik", "Olahraga", "Seni", "Teknologi", "Lainnya"];

const tingkatConfig: Record<Tingkat, { bg: string; text: string; border: string; from: string; to: string }> = {
  Internasional: {
    bg: "bg-amber-50 dark:bg-amber-500/10",
    text: "text-amber-600 dark:text-amber-400",
    border: "border-amber-200 dark:border-amber-400/20",
    from: "from-amber-400",
    to: "to-orange-500",
  },
  Nasional: {
    bg: "bg-blue-50 dark:bg-blue-500/10",
    text: "text-blue-600 dark:text-blue-400",
    border: "border-blue-200 dark:border-blue-400/20",
    from: "from-blue-400",
    to: "to-blue-600",
  },
  Provinsi: {
    bg: "bg-violet-50 dark:bg-violet-500/10",
    text: "text-violet-600 dark:text-violet-400",
    border: "border-violet-200 dark:border-violet-400/20",
    from: "from-violet-400",
    to: "to-violet-600",
  },
  Kabupaten: {
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    text: "text-emerald-600 dark:text-emerald-400",
    border: "border-emerald-200 dark:border-emerald-400/20",
    from: "from-emerald-400",
    to: "to-emerald-600",
  },
};

const juaraConfig = (juara: string): { icon: React.ReactNode; medalColor: string; ringColor: string } => {
  if (juara.includes("1") || juara.toLowerCase().includes("gold"))
    return {
      icon: <Trophy size={28} className="text-amber-400" />,
      medalColor: "from-amber-300 to-amber-500",
      ringColor: "ring-amber-300/40 dark:ring-amber-400/20",
    };
  if (juara.includes("2") || juara.toLowerCase().includes("silver"))
    return {
      icon: <Medal size={28} className="text-slate-400" />,
      medalColor: "from-slate-300 to-slate-500",
      ringColor: "ring-slate-300/40 dark:ring-slate-400/20",
    };
  return {
    icon: <Award size={28} className="text-amber-700" />,
    medalColor: "from-amber-600 to-amber-800",
    ringColor: "ring-amber-600/30 dark:ring-amber-700/20",
  };
};

// Ilustrasi sertifikat SVG
function CertificateIllustration({ from, to, icon, juara }: {
  from: string; to: string; icon: React.ReactNode; juara: string
}) {
  return (
    <div className={`relative w-full h-full min-h-[160px] rounded-2xl bg-gradient-to-br ${from} ${to} flex flex-col items-center justify-center gap-3 overflow-hidden`}>
      {/* Dekorasi */}
      <div className="absolute top-2 left-2 w-16 h-16 bg-white/10 rounded-full blur-xl" />
      <div className="absolute bottom-2 right-2 w-12 h-12 bg-black/10 rounded-full blur-lg" />

      {/* Border dekorasi dalam */}
      <div className="absolute inset-3 rounded-xl border border-white/20 pointer-events-none" />
      <div className="absolute inset-[18px] rounded-lg border border-white/10 pointer-events-none" />

      {/* Ornamen sudut */}
      <div className="absolute top-4 left-4 w-3 h-3 border-t-2 border-l-2 border-white/40 rounded-tl" />
      <div className="absolute top-4 right-4 w-3 h-3 border-t-2 border-r-2 border-white/40 rounded-tr" />
      <div className="absolute bottom-4 left-4 w-3 h-3 border-b-2 border-l-2 border-white/40 rounded-bl" />
      <div className="absolute bottom-4 right-4 w-3 h-3 border-b-2 border-r-2 border-white/40 rounded-br" />

      {/* Icon */}
      <div className="relative z-10 w-14 h-14 bg-white/15 border border-white/25 rounded-2xl flex items-center justify-center shadow-lg backdrop-blur-sm">
        {icon}
      </div>

      {/* Teks */}
      <p className="relative z-10 text-[11px] font-black text-white/90 uppercase tracking-widest text-center px-4">
        {juara}
      </p>

      {/* Garis bawah dekorasi */}
      <div className="relative z-10 flex items-center gap-1">
        <div className="w-6 h-px bg-white/30" />
        <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
        <div className="w-6 h-px bg-white/30" />
      </div>
    </div>
  );
}

export default function PrestasiGrid() {
  const [aktif, setAktif] = useState("Semua");

  const filtered = aktif === "Semua"
    ? prestasi
    : prestasi.filter((p) => p.kategori === aktif);

  return (
    <section id="prestasi-grid" className="pb-24 md:pb-32 bg-white dark:bg-[#020617]">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8 pt-20">

        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em] mb-3 block">
            Daftar Lengkap
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Semua Prestasi
          </h2>
          <div className="w-12 h-1 bg-blue-600 dark:bg-blue-500 mx-auto mt-6 rounded-full" />
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {kategoriList.map((k) => (
            <button
              key={k}
              onClick={() => setAktif(k)}
              className={`text-xs font-bold px-5 py-2.5 rounded-full border transition-all duration-300 ${
                aktif === k
                  ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/30"
                  : "bg-white dark:bg-white/[0.02] border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:border-blue-200 dark:hover:border-blue-500/20 hover:text-blue-600 dark:hover:text-blue-400"
              }`}
            >
              {k}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <AnimatePresence mode="wait" initial={false}>
            {filtered.map((item, i) => {
              const tc = tingkatConfig[item.tingkat];
              const jc = juaraConfig(item.juara);
              return (
                <motion.div
                  key={item.judul + item.tahun + aktif}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  className="group flex flex-col rounded-[2rem] bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 shadow-lg shadow-slate-200/60 dark:shadow-none hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1.5 hover:border-blue-200 dark:hover:border-blue-500/20 transition-all duration-500 overflow-hidden"
                >
                  {/* Bagian atas: ilustrasi sertifikat */}
                  <div className="p-4 pb-0">
                    <CertificateIllustration
                      from={tc.from}
                      to={tc.to}
                      icon={jc.icon}
                      juara={item.juara}
                    />
                  </div>

                  {/* Bagian bawah: info */}
                  <div className="p-5">
                    {/* Badge tingkat + tahun */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border ${tc.bg} ${tc.text} ${tc.border}`}>
                        {item.tingkat}
                      </span>
                      <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500">
                        {item.tahun}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight leading-snug mb-1">
                      {item.judul}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-3">
                      {item.siswa}
                    </p>

                    <div className="pt-3 border-t border-slate-100 dark:border-white/10 flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                        {item.kategori}
                      </span>
                      <span className={`inline-flex items-center gap-1.5 text-[10px] font-black px-2.5 py-1 rounded-full bg-gradient-to-r ${jc.medalColor} text-white`}>
                        {item.juara}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}