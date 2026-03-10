"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, Instagram, Youtube, Facebook, GraduationCap, ChevronRight } from "lucide-react";

const links = {
  sekolah: [
    { label: "Profil Sekolah", href: "/profil" },
    { label: "Visi & Misi", href: "/profil#visi-misi" },
    { label: "Struktur Organisasi", href: "/profil#struktur" },
    { label: "Guru & Staff", href: "/profil#guru" },
    { label: "Akreditasi", href: "/profil#akreditasi" },
  ],
  akademik: [
    { label: "Kurikulum", href: "/akademik" },
    { label: "Ekstrakurikuler", href: "/akademik#ekskul" },
    { label: "Kalender Akademik", href: "/akademik#kalender" },
    { label: "Prestasi", href: "/prestasi" },
    { label: "Virtual Tour", href: "/akademik#tour" },
  ],
  layanan: [
    { label: "PPDB 2025/2026", href: "/ppdb" },
    { label: "Portal Siswa", href: "/portal" },
    { label: "Berita & Kegiatan", href: "/berita" },
    { label: "Galeri", href: "/berita#galeri" },
    { label: "Kontak", href: "#kontak" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-[#020617] transition-colors duration-500 border-t border-slate-200 dark:border-white/5">

      <div className="w-full max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 md:gap-8">

          {/* 1. Brand & About */}
          <div className="lg:col-span-2 md:pr-10">
            <Link href="/" className="flex items-center gap-3 group mb-6 w-fit">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-blue-600/30 group-hover:rotate-6 transition-transform shrink-0">
                <GraduationCap size={24} />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-bold text-slate-900 dark:text-white tracking-tighter text-lg">
                  SMAN 1
                </span>
                <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest mt-1">
                  NAMA KOTA
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-8 font-medium max-w-sm">
              Membentuk generasi unggul, berkarakter, dan berprestasi sejak 1995.
              Sekolah terbaik pilihan keluarga Indonesia dengan kurikulum berstandar global.
            </p>

            {/* Social Media Icons */}
            <div className="flex items-center gap-3">
              {[
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Youtube, href: "#", label: "YouTube" },
                { icon: Facebook, href: "#", label: "Facebook" },
              ].map(({ icon: Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-white/5 dark:hover:text-blue-400 hover:border-blue-200 dark:hover:border-blue-500/30 transition-all duration-300"
                >
                  <Icon size={18} strokeWidth={1.5} />
                </Link>
              ))}
            </div>
          </div>

          {/* 2. Links Columns */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-[11px] font-bold text-slate-900 dark:text-white uppercase tracking-widest mb-6">
                {title}
              </h4>
              <ul className="space-y-4">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-center text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      <ChevronRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 mr-1 transition-all duration-300 text-blue-600 dark:text-blue-400" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 3. Kontak Row - SIMETRIS & ICON BERWARNA */}
       <div className="mt-16 md:mt-20 pt-10 border-t border-slate-200 dark:border-white/10 flex justify-center">
          <div
            id="kontak"
            className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12"
          >
            {[
              {
                icon: MapPin,
                title: "Alamat Utama",
                value: "Jl. Pendidikan No. 1, Nama Kota, Provinsi 12345",
                color: "text-red-500 dark:text-red-400", 
              },
              {
                icon: Phone,
                title: "Telepon / WhatsApp",
                value: "+62 812 3456 7890",
                color: "text-blue-500 dark:text-blue-400", 
              },
              {
                icon: Mail,
                title: "Email Resmi",
                value: "info@sman1namakota.sch.id",
                color: "text-blue-600 dark:text-blue-500", 
              },
            ].map(({ icon: Icon, title, value, color }) => (
              <div key={title} className="flex flex-col items-center text-center group cursor-pointer px-4">
                
                {/* Icon diperkecil menjadi size={28} */}
                <div className={`mb-3 ${color} transform group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-300`}>
                  <Icon size={28} strokeWidth={2} className="drop-shadow-sm" />
                </div>
                
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-widest mb-1.5">
                    {title}
                  </p>
                  <p className="text-[13px] md:text-sm font-medium text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {value}
                  </p>
                </div>
                
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Bottom Bar */}
      <div className="border-t border-slate-200 dark:border-white/10 bg-white dark:bg-transparent">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
          <p>© 2026 SMAN 1 Nama Kota. Hak Cipta Dilindungi.</p>
          <div className="flex items-center gap-6">
            <Link href="/sitemap" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Sitemap
            </Link>
            <Link href="/privasi" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Kebijakan Privasi
            </Link>
          </div>
        </div>
      </div>

    </footer>
  );
}