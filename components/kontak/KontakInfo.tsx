"use client";

import { motion } from "framer-motion";
import {
  MapPin, Phone, Mail, Clock, Instagram,
  Youtube, Facebook, Twitter
} from "lucide-react";

const infoItems = [
  {
    icon: MapPin,
    label: "Alamat Lengkap",
    value: "Jl. Pendidikan No. 1, Kecamatan Contoh, Nama Kota, 12345",
    color: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-50 dark:bg-blue-500/10",
  },
  {
    icon: Phone,
    label: "Telepon / WA",
    value: "(021) 1234-5678",
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
  },
  {
    icon: Mail,
    label: "Email Resmi",
    value: "info@sman1namakota.sch.id",
    color: "text-violet-600 dark:text-violet-400",
    bg: "bg-violet-50 dark:bg-violet-500/10",
  },
];

const jamOperasional = [
  { hari: "Senin — Kamis", jam: "07.00 — 15.30 WIB" },
  { hari: "Jumat", jam: "07.00 — 11.30 WIB" },
  { hari: "Sabtu", jam: "07.00 — 13.00 WIB" },
  { hari: "Minggu & Libur", jam: "Tutup" },
];

const sosmed = [
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { icon: Youtube, label: "YouTube", href: "https://youtube.com" },
  { icon: Facebook, label: "Facebook", href: "https://facebook.com" },
  { icon: Twitter, label: "Twitter", href: "https://twitter.com" },
];

export default function KontakInfo() {
  return (
    <section className="py-8 bg-white dark:bg-[#020617]">
      <div className="w-full max-w-5xl mx-auto px-6 md:px-8">
        <div className="flex flex-col gap-6">

          {/* Baris 1: 3 Kotak Info Kontak */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {infoItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex flex-col gap-4 p-8 rounded-[2rem] bg-white dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/10 shadow-lg shadow-slate-200/40 dark:shadow-none hover:-translate-y-1 hover:shadow-xl transition-all duration-300 text-center items-center"
              >
                <div className={`w-14 h-14 rounded-2xl ${item.bg} flex items-center justify-center shrink-0`}>
                  <item.icon size={24} className={item.color} />
                </div>
                <div>
                  <p className="text-[11px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-2">
                    {item.label}
                  </p>
                  <p className="text-sm md:text-base font-bold text-slate-800 dark:text-slate-200 leading-relaxed">
                    {item.value}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Baris 2: Jam Operasional & Sosmed */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            
            {/* Jam Operasional - Mengambil ruang lebih besar (3 kolom grid) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="lg:col-span-3 p-8 rounded-[2rem] bg-white dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/10 shadow-lg shadow-slate-200/40 dark:shadow-none"
            >
              <div className="flex items-center gap-3 mb-6">
                <Clock size={20} className="text-amber-500" />
                <h3 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">Jam Operasional</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {jamOperasional.map((j, i) => (
                  <div key={i} className={`flex flex-col p-4 rounded-2xl border ${j.jam === "Tutup" ? "bg-red-50/50 dark:bg-red-500/10 border-red-100 dark:border-red-500/20" : "bg-slate-50 dark:bg-white/5 border-slate-200/50 dark:border-white/5"}`}>
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">{j.hari}</span>
                    <span className={`text-sm font-black ${j.jam === "Tutup" ? "text-red-500 dark:text-red-400" : "text-slate-800 dark:text-slate-200"}`}>{j.jam}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Sosmed - Mengambil ruang sisanya (2 kolom grid) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="lg:col-span-2 p-8 rounded-[2rem] bg-slate-900 dark:bg-white/[0.04] border border-slate-800 dark:border-white/10 shadow-lg flex flex-col justify-center"
            >
              <h3 className="text-lg font-black text-white tracking-tight mb-2 text-center lg:text-left">Tetap Terhubung</h3>
              <p className="text-slate-400 text-sm font-medium mb-6 text-center lg:text-left">Ikuti update terbaru kami di media sosial.</p>
              
              <div className="grid grid-cols-2 gap-3">
                {sosmed.map((s, i) => (
                  <a
                    key={i}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 p-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/5 transition-all text-white group"
                  >
                    <s.icon size={18} className="group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-bold">{s.label}</span>
                  </a>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}