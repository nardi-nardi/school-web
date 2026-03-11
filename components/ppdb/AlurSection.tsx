"use client";

import { motion } from "framer-motion";
import { UserPlus, Upload, Clock, CheckCircle, BookOpen, PartyPopper } from "lucide-react";

const alur = [
  {
    icon: UserPlus,
    title: "Buat Akun",
    desc: "Daftar akun di portal PPDB online menggunakan email aktif dan nomor HP yang bisa dihubungi.",
  },
  {
    icon: Upload,
    title: "Upload Dokumen",
    desc: "Unggah seluruh dokumen persyaratan dalam format PDF atau JPG maksimal 2MB per file.",
  },
  {
    icon: BookOpen,
    title: "Pilih Jalur & Jurusan",
    desc: "Pilih jalur pendaftaran dan jurusan yang diinginkan sesuai dengan kualifikasi yang dimiliki.",
  },
  {
    icon: Clock,
    title: "Tunggu Verifikasi",
    desc: "Panitia akan memverifikasi dokumen dalam 2x24 jam. Pantau status di portal PPDB.",
  },
  {
    icon: CheckCircle,
    title: "Pengumuman",
    desc: "Hasil seleksi diumumkan secara online. Peserta yang lolos wajib melakukan daftar ulang.",
  },
  {
    icon: PartyPopper,
    title: "Daftar Ulang",
    desc: "Lakukan daftar ulang dengan membawa dokumen asli ke sekolah pada waktu yang ditentukan.",
  },
];

export default function AlurSection() {
  return (
    <section id="alur" className="pb-24 md:pb-32 bg-white dark:bg-[#020617]">
      <div className="w-full max-w-3xl mx-auto px-6 md:px-8 pt-20">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em] mb-3 block">
            Tata Cara
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Alur Pendaftaran
          </h2>
          <div className="w-12 h-1 bg-blue-600 dark:bg-blue-500 mx-auto mt-6 rounded-full" />
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-slate-200 dark:bg-white/10 rounded-full" />

          {alur.map((item, i) => {
            const isLast = i === alur.length - 1;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="relative flex gap-6 mb-5 last:mb-0"
              >
                {/* Dot */}
                <div className="relative z-10 shrink-0 mt-[22px]">
                  <div className={`w-[22px] h-[22px] rounded-full border-2 flex items-center justify-center ${
                    isLast
                      ? "bg-blue-600 border-blue-600 shadow-md shadow-blue-600/40"
                      : "bg-white dark:bg-[#020617] border-slate-300 dark:border-white/20"
                  }`}>
                    {isLast && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                </div>

                {/* Card */}
                <div className={`flex-1 flex items-start gap-4 p-5 rounded-[1.5rem] border transition-all duration-300 hover:-translate-y-1 cursor-default ${
                  isLast
                    ? "bg-blue-600 border-blue-500 shadow-xl shadow-blue-600/20"
                    : "bg-white dark:bg-white/[0.02] border-slate-200 dark:border-white/10 shadow-md shadow-slate-200/60 dark:shadow-none hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-200 dark:hover:border-blue-500/20"
                }`}>
                  <div className={`shrink-0 w-10 h-10 rounded-2xl flex items-center justify-center ${
                    isLast
                      ? "bg-white/15 border border-white/20"
                      : "bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-400/20"
                  }`}>
                    <item.icon size={18} className={isLast ? "text-white" : "text-blue-600 dark:text-blue-400"} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className={`text-[10px] font-black uppercase tracking-widest ${
                        isLast ? "text-blue-100" : "text-slate-400 dark:text-slate-500"
                      }`}>
                        Langkah {i + 1}
                      </span>
                    </div>
                    <h3 className={`text-base font-bold tracking-tight mb-1 ${
                      isLast ? "text-white" : "text-slate-900 dark:text-white"
                    }`}>
                      {item.title}
                    </h3>
                    <p className={`text-sm font-medium leading-relaxed ${
                      isLast ? "text-blue-100" : "text-slate-500 dark:text-slate-400"
                    }`}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 p-6 rounded-[1.75rem] bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-400/20 text-center"
        >
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-300 mb-4">
            Siap mendaftar? Klik tombol di bawah untuk memulai proses pendaftaran online.
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold px-8 py-3 rounded-2xl transition-colors duration-300 shadow-lg shadow-blue-600/30"
          >
            <UserPlus size={16} />
            Mulai Pendaftaran
          </a>
        </motion.div>

      </div>
    </section>
  );
}