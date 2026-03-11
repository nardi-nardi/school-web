"use client";

import { motion } from "framer-motion";
import { FileText, Check } from "lucide-react";

const dokumen = [
  { nama: "Ijazah / Surat Keterangan Lulus (SKL)", keterangan: "Fotokopi dilegalisir" },
  { nama: "Kartu Keluarga (KK)", keterangan: "Fotokopi + asli" },
  { nama: "Akta Kelahiran", keterangan: "Fotokopi + asli" },
  { nama: "Rapor SMP/MTs semester 1–5", keterangan: "Fotokopi dilegalisir" },
  { nama: "Pas foto 3x4 berwarna", keterangan: "6 lembar background merah" },
  { nama: "Surat Keterangan Sehat", keterangan: "Dari puskesmas/dokter" },
  { nama: "NISN (Nomor Induk Siswa Nasional)", keterangan: "Cetak dari Data Pokok Pendidikan" },
  { nama: "KTP orang tua/wali", keterangan: "Fotokopi + asli" },
];

export default function PersyaratanSection() {
  return (
    <section id="persyaratan" className="pb-24 md:pb-32 bg-slate-50 dark:bg-white/[0.01]">
      <div className="w-full max-w-3xl mx-auto px-6 md:px-8 pt-20">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em] mb-3 block">
            Dokumen
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Persyaratan Pendaftaran
          </h2>
          <div className="w-12 h-1 bg-blue-600 dark:bg-blue-500 mx-auto mt-6 rounded-full" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-8 rounded-[2rem] bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 shadow-xl shadow-slate-200/60 dark:shadow-none"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-blue-600/30">
              <FileText size={24} className="text-white" />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500 mb-1">
                Wajib Dilengkapi
              </p>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                Dokumen yang Dibutuhkan
              </h3>
            </div>
          </div>

          <div className="space-y-3">
            {dokumen.map((d, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                className="flex items-center justify-between gap-4 p-4 rounded-2xl hover:bg-blue-50 dark:hover:bg-white/5 border border-transparent hover:border-blue-100 dark:hover:border-white/10 transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-xl bg-blue-600 flex items-center justify-center shrink-0 shadow-md shadow-blue-600/30">
                    <Check size={13} className="text-white" />
                  </div>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    {d.nama}
                  </span>
                </div>
                <span className="shrink-0 text-[10px] font-bold text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-2.5 py-1 rounded-full">
                  {d.keterangan}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}