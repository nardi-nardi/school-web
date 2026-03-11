"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Apakah pendaftaran PPDB dilakukan secara online?",
    a: "Ya, seluruh proses pendaftaran dilakukan secara online melalui portal PPDB resmi. Calon peserta didik cukup mengakses portal, membuat akun, dan mengikuti alur pendaftaran yang tersedia.",
  },
  {
    q: "Berapa biaya pendaftaran PPDB?",
    a: "Pendaftaran PPDB tidak dipungut biaya apapun (gratis). Jika ada pihak yang meminta biaya atas nama sekolah, harap segera laporkan kepada panitia.",
  },
  {
    q: "Apakah bisa mendaftar lebih dari satu jalur?",
    a: "Tidak. Setiap calon peserta didik hanya diperbolehkan mendaftar pada satu jalur saja. Pastikan Anda memilih jalur yang paling sesuai dengan kondisi dan kualifikasi Anda.",
  },
  {
    q: "Bagaimana cara mengetahui hasil seleksi?",
    a: "Hasil seleksi dapat dilihat secara online melalui portal PPDB dengan login menggunakan akun yang sudah dibuat. Pengumuman juga akan ditempel di papan informasi sekolah.",
  },
  {
    q: "Apa yang harus dilakukan setelah dinyatakan lolos?",
    a: "Peserta yang dinyatakan lolos wajib melakukan daftar ulang pada waktu yang telah ditentukan dengan membawa seluruh dokumen asli ke sekolah. Peserta yang tidak daftar ulang dianggap mengundurkan diri.",
  },
  {
    q: "Apakah ada tes masuk atau seleksi akademik?",
    a: "Seleksi dilakukan berdasarkan jalur yang dipilih. Jalur Zonasi menggunakan jarak domisili, Jalur Prestasi menggunakan nilai rapor dan sertifikat, Jalur Afirmasi menggunakan bukti ekonomi, dan Jalur Mutasi menggunakan surat tugas orang tua.",
  },
];

function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07, duration: 0.4 }}
      className={`rounded-[1.5rem] border transition-all duration-300 overflow-hidden ${
        open
          ? "bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-400/20 shadow-lg shadow-blue-500/10"
          : "bg-white dark:bg-white/[0.02] border-slate-200 dark:border-white/10 shadow-md shadow-slate-200/60 dark:shadow-none"
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-5 text-left"
      >
        <span className={`text-sm font-bold tracking-tight ${
          open ? "text-blue-700 dark:text-blue-400" : "text-slate-900 dark:text-white"
        }`}>
          {faq.q}
        </span>
        <div className={`shrink-0 w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-300 ${
          open
            ? "bg-blue-600 text-white rotate-180"
            : "bg-slate-100 dark:bg-white/5 text-slate-400"
        }`}>
          <ChevronDown size={16} />
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-5 pb-5">
              <div className="w-full h-px bg-blue-200 dark:bg-blue-400/20 mb-4" />
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
                {faq.a}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQSection() {
  return (
    <section id="faq" className="pb-24 md:pb-32 bg-slate-50 dark:bg-white/[0.01]">
      <div className="w-full max-w-3xl mx-auto px-6 md:px-8 pt-20">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em] mb-3 block">
            Tanya Jawab
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Pertanyaan Umum
          </h2>
          <div className="w-12 h-1 bg-blue-600 dark:bg-blue-500 mx-auto mt-6 rounded-full" />
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
}