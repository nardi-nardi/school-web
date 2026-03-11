"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, User, GraduationCap, Home, BookOpen,
  Users, Award, Newspaper, Phone, ClipboardList,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "../toggle/ModeToggle";

const navLinks = [
  { label: "Beranda", href: "/", icon: Home },
  { label: "Profil", href: "/profil", icon: Users },
  { label: "Akademik", href: "/akademik", icon: BookOpen },
  { label: "PPDB", href: "/ppdb", icon: ClipboardList },
  { label: "Prestasi", href: "/prestasi", icon: Award },
  { label: "Berita", href: "/berita", icon: Newspaper },
  { label: "Kontak", href: "#kontak", icon: Phone },
];

function isActive(href: string, pathname: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileSidebar({ isOpen, onClose }: MobileSidebarProps) {
  const pathname = usePathname();
  const prevPathname = useRef(pathname);

  // Fix: pakai ref untuk hindari setState langsung dalam effect
  useEffect(() => {
    if (prevPathname.current !== pathname) {
      prevPathname.current = pathname;
      onClose();
    }
  }, [pathname]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm lg:hidden"
          />

          {/* Sidebar */}
          <motion.div
            key="sidebar"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
            className="fixed top-0 left-0 h-full w-72 z-[70] bg-white dark:bg-[#0a0f1e] border-r border-slate-200 dark:border-white/10 shadow-2xl flex flex-col lg:hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-5 border-b border-slate-100 dark:border-white/10">
              <Link href="/" className="flex items-center gap-2.5 group">
                <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/30 group-hover:rotate-6 transition-transform shrink-0">
                  <GraduationCap size={18} className="text-white" />
                </div>
                <div className="flex flex-col leading-none">
                  <span className="font-bold text-slate-900 dark:text-white tracking-tighter text-base">
                    SMAN 1
                  </span>
                  <span className="text-[9px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest mt-0.5">
                    NAMA KOTA
                  </span>
                </div>
              </Link>
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex-1 overflow-y-auto px-4 py-4">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-600 px-3 mb-3">
                Menu
              </p>
              <div className="flex flex-col gap-1">
                {navLinks.map((link, i) => {
                  const active = isActive(link.href, pathname);
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04, duration: 0.3, ease: "easeOut" }}
                    >
                      <Link
                        href={link.href}
                        className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold transition-all duration-200 group ${
                          active
                            ? "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400"
                            : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 hover:text-blue-600 dark:hover:text-blue-400"
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-all duration-200 ${
                          active
                            ? "bg-blue-600 border-blue-600"
                            : "bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/10 group-hover:bg-blue-600 group-hover:border-blue-600"
                        }`}>
                          <link.icon size={15} className={`transition-colors duration-200 ${
                            active
                              ? "text-white"
                              : "text-slate-400 dark:text-slate-500 group-hover:text-white"
                          }`} />
                        </div>
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </nav>

            {/* Footer */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.35, ease: "easeOut" }}
              className="px-4 py-5 border-t border-slate-100 dark:border-white/10 flex flex-col gap-3"
            >
              <Link
                href="/portal"
                className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold transition-all duration-200 group ${
                  isActive("/portal", pathname)
                    ? "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 hover:text-blue-600 dark:hover:text-blue-400"
                }`}
              >
                <div className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-all duration-200 ${
                  isActive("/portal", pathname)
                    ? "bg-blue-600 border-blue-600"
                    : "bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/10 group-hover:bg-blue-600 group-hover:border-blue-600"
                }`}>
                  <User size={15} className={`transition-colors duration-200 ${
                    isActive("/portal", pathname)
                      ? "text-white"
                      : "text-slate-400 dark:text-slate-500 group-hover:text-white"
                  }`} />
                </div>
                Portal Siswa
              </Link>

              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl h-11 shadow-lg shadow-blue-600/20">
                Daftar Sekarang
              </Button>

              <div className="flex items-center justify-between px-1">
                <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">Tampilan</span>
                <ModeToggle />
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}