"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Menu, User, GraduationCap } from "lucide-react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "../toggle/ModeToggle";
import MobileSidebar from "./MobileSidebar";

const navLinks = [
  { label: "Beranda", href: "/" },
  { label: "Profil", href: "/profil" },
  { label: "Akademik", href: "/akademik" },
  { label: "PPDB", href: "/ppdb" },
  { label: "Prestasi", href: "/prestasi" },
  { label: "Berita", href: "/berita" },
  { label: "Kontak", href: "/kontak" },
];

function isActive(href: string, pathname: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const prevPathname = useRef(pathname);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fix: pakai ref untuk deteksi perubahan pathname, hindari setState langsung dalam effect
  useEffect(() => {
    if (prevPathname.current !== pathname) {
      prevPathname.current = pathname;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSidebarOpen(false);
    }
  }, [pathname]);

  return (
    <>
      <div
        className={`fixed top-0 left-0 w-full h-28 z-[49] transition-opacity duration-500 pointer-events-none ${
          scrolled
            ? "opacity-100 backdrop-blur-md [mask-image:linear-gradient(to_bottom,black_60%,transparent)]"
            : "opacity-0"
        }`}
      />

      <header className="sticky top-0 w-full z-50 flex justify-center pt-2 px-4 pointer-events-none">
        <div
          className={`transition-all duration-500 ease-in-out border flex items-center justify-between pointer-events-auto w-full max-w-7xl rounded-2xl px-5 md:px-8 py-3 md:py-4 ${
            scrolled
              ? "bg-white/90 dark:bg-[#020617]/90 backdrop-blur-xl border-slate-200 dark:border-white/10 shadow-xl shadow-blue-500/10"
              : "bg-white dark:bg-white/5 backdrop-blur-md border-transparent shadow-none"
          }`}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-9 h-9 md:w-10 md:h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-600/30 group-hover:rotate-6 transition-transform shrink-0">
              <GraduationCap size={20} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-bold text-slate-900 dark:text-white tracking-tighter text-base md:text-lg">
                SMAN 1
              </span>
              <span className="text-[9px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest mt-0.5">
                NAMA KOTA
              </span>
            </div>
          </Link>

          {/* Nav desktop */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.href, pathname);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[13px] font-semibold px-3 py-2 rounded-full transition-all duration-200 tracking-wide ${
                    active
                      ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10"
                      : "text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-3">
            <Link
              href="/portal"
              className={`hidden lg:flex items-center gap-1.5 text-sm font-bold transition-colors shrink-0 ${
                isActive("/portal", pathname)
                  ? "text-blue-600 dark:text-blue-400"
                  : "text-slate-600 dark:text-white/70 hover:text-blue-600 dark:hover:text-white"
              }`}
            >
              <User size={15} className="text-blue-600 dark:text-blue-400" />
              Portal
            </Link>

            <Button className="hidden lg:flex bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 rounded-full shadow-md active:scale-95 transition-all shrink-0 border-none h-9 text-sm">
              Daftar Sekarang
            </Button>

            <div className="hidden lg:block w-px h-6 bg-slate-200 dark:bg-white/10" />

            <ModeToggle />

            <button
              className="lg:hidden p-2 text-slate-900 dark:text-white bg-slate-100 dark:bg-white/5 rounded-xl border border-slate-200 dark:border-white/10"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      <MobileSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </>
  );
}