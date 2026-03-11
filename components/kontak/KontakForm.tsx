"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";

const topikList = [
  "Informasi PPDB",
  "Informasi Akademik",
  "Kerjasama & Kemitraan",
  "Pengaduan",
  "Lainnya",
];

export default function KontakForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    nama: "", email: "", telepon: "", topik: "", pesan: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.nama || !form.email || !form.pesan) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  const inputClass = "w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 transition-all";

  return (
    <section className="py-12 pb-24 md:pb-32 bg-white dark:bg-[#020617]">
      <div className="w-full max-w-5xl mx-auto px-6 md:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="p-8 md:p-12 rounded-[2.5rem] bg-white dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/10 shadow-2xl shadow-slate-200/50 dark:shadow-none"
        >
          {/* Header Form */}
          <div className="mb-10 text-center max-w-xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black tracking-tighter text-slate-900 dark:text-white mb-4">
              Kirim Pesan Langsung
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
              Gunakan formulir ini untuk pertanyaan spesifik. Tim kami akan segera merespons pesan kamu melalui email.
            </p>
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center text-center py-16 gap-4"
            >
              <div className="w-20 h-20 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-400/20 flex items-center justify-center mb-2">
                <CheckCircle size={40} className="text-emerald-500" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                Pesan Terkirim!
              </h3>
              <p className="text-slate-500 dark:text-slate-400 font-medium max-w-sm">
                Terima kasih telah menghubungi kami. Kami akan meninjau pesan kamu dan membalasnya dalam waktu maksimal 1x24 jam.
              </p>
              <button
                onClick={() => { setSubmitted(false); setForm({ nama: "", email: "", telepon: "", topik: "", pesan: "" }); }}
                className="mt-6 text-sm font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 transition-colors"
              >
                ← Kirim pesan baru
              </button>
            </motion.div>
          ) : (
            <div className="flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider pl-2">
                    Nama Lengkap <span className="text-red-500">*</span>
                  </label>
                  <input type="text" name="nama" value={form.nama} onChange={handleChange} placeholder="Masukkan nama kamu" className={inputClass} />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider pl-2">
                    Alamat Email <span className="text-red-500">*</span>
                  </label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="email@contoh.com" className={inputClass} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider pl-2">
                    No. Telepon / WA
                  </label>
                  <input type="tel" name="telepon" value={form.telepon} onChange={handleChange} placeholder="08xxxxxxxxxx" className={inputClass} />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider pl-2">
                    Topik Pesan
                  </label>
                  <select name="topik" value={form.topik} onChange={handleChange} className={inputClass}>
                    <option value="">Pilih topik diskusi...</option>
                    {topikList.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider pl-2">
                  Isi Pesan <span className="text-red-500">*</span>
                </label>
                <textarea name="pesan" value={form.pesan} onChange={handleChange} placeholder="Tuliskan pesan atau pertanyaanmu di sini..." rows={5} className={`${inputClass} resize-none`} />
              </div>

              <div className="mt-4 flex justify-end">
                <button
                  onClick={handleSubmit}
                  disabled={loading || !form.nama || !form.email || !form.pesan}
                  className="flex items-center justify-center gap-2 w-full md:w-auto md:min-w-[200px] bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 dark:text-slate-900 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold px-8 py-4 rounded-2xl transition-all duration-300 shadow-xl shadow-slate-900/20 dark:shadow-white/10 active:scale-[0.98]"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white dark:border-slate-900/30 dark:border-t-slate-900 rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send size={16} />
                      Kirim Pesan
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </motion.div>

      </div>
    </section>
  );
}