"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, User, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "../toggle/ModeToggle";

const navLinks = [
  { label: "Beranda", href: "/" },
  { label: "Profil", href: "/profil" },
  { label: "Akademik", href: "/akademik" },
  { label: "PPDB", href: "/ppdb" },
  { label: "Kontak", href: "#kontak" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* TOP BLUR MASK: Tetap ada untuk menutupi celah saat melayang */}
      <div 
        className={`fixed top-0 left-0 w-full h-28 z-[49] transition-opacity duration-500 pointer-events-none ${
          scrolled 
            ? "opacity-100 backdrop-blur-md [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" 
            : "opacity-0"
        }`} 
      />

      {/* HEADER: Menggunakan sticky agar menghormati Announcement Bar di atasnya */}
      <header 
        className="sticky top-0 w-full z-50 flex justify-center pt-2 px-4 pointer-events-none"
      >
        <div
          className={`transition-all duration-500 ease-in-out border flex items-center justify-between pointer-events-auto w-full max-w-7xl rounded-2xl px-8 py-4 ${
            scrolled
              ? "bg-white/90 dark:bg-[#020617]/90 backdrop-blur-xl border-slate-200 dark:border-white/10 shadow-xl shadow-blue-500/10" 
              : "bg-white dark:bg-white/5 backdrop-blur-md border-transparent shadow-none"
          }`}
        >
          
          {/* 1. KIRI: LOGO SECTION */}
          <div className="flex-1 flex justify-start">
            <Link href="/" className="flex items-center gap-3 group">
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
          </div>

          {/* 2. TENGAH: NAVIGATION */}
          <nav className="hidden lg:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[13px] font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-white px-4 py-2 rounded-full transition-all tracking-wide"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* 3. KANAN: ACTIONS */}
          <div className="flex-1 flex justify-end items-center gap-4">
            <Link 
              href="/portal" 
              className="hidden lg:flex items-center gap-2 text-sm font-bold text-slate-600 dark:text-white/70 hover:text-blue-600 dark:hover:text-white transition-colors shrink-0"
            >
              <User size={16} className="text-blue-600 dark:text-blue-400" />
              Portal
            </Link>
            
            <Button className="hidden lg:flex bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 rounded-full shadow-md active:scale-95 transition-all shrink-0 border-none h-10">
              Daftar Sekarang
            </Button>

            <div className="hidden lg:block w-[1px] h-6 bg-slate-200 dark:bg-white/10 mx-1" />

            <ModeToggle />
            
            <button 
              className="lg:hidden p-2 text-slate-900 dark:text-white bg-slate-100 dark:bg-white/5 rounded-lg border border-slate-200 dark:border-white/10" 
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {/* MOBILE MENU */}
          {isOpen && (
            <div className="lg:hidden absolute top-[110%] left-0 w-full bg-white dark:bg-[#020617] border border-slate-200 dark:border-white/10 rounded-2xl p-6 flex flex-col gap-4 shadow-2xl animate-in fade-in zoom-in-95 backdrop-blur-xl">
              {navLinks.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href} 
                  className="text-slate-600 dark:text-slate-300 font-bold py-3 border-b border-slate-50 dark:border-white/5"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Button className="w-full bg-blue-600 py-6 text-lg font-bold">
                Daftar Sekarang
              </Button>
            </div>
          )}
        </div>
      </header>
    </>
  );
}