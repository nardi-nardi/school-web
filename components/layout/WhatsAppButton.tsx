"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, MessageCircleDashed, MessageCircleDashedIcon,  } from "lucide-react"; // Pake MessageSquare

const PHONE = "6281234567890"; 
const MESSAGE = "Halo Admin SMAN 1, saya ingin bertanya tentang informasi pendaftaran dan akademik.";

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);

  const waUrl = `https://wa.me/${PHONE}?text=${encodeURIComponent(MESSAGE)}`;

  return (
    <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 flex flex-col items-end gap-4">

      {/* Popup Card */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="bg-white dark:bg-[#020617] border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl shadow-slate-200/50 dark:shadow-none w-[320px] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 p-5 flex items-center gap-4 relative">
              <div className="relative w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center shrink-0 border border-white/20">
                <MessageCircleDashed size={24} className="text-white fill-white/10" strokeWidth={1.5} />
              </div>
              
              <div className="flex-1 relative z-10">
                <p className="font-bold text-white text-base tracking-tight leading-tight">Admin SMAN 1</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse shadow-[0_0_8px_rgba(134,239,172,0.8)]" />
                  <p className="text-xs text-emerald-50 font-medium tracking-wide">Online Sekarang</p>
                </div>
              </div>

              <button
                onClick={() => setOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-black/10 text-white/90 hover:bg-black/20 transition-colors"
              >
                <X size={16} strokeWidth={2} />
              </button>
            </div>

            {/* Body Area */}
            <div className="p-5 bg-slate-50 dark:bg-white/[0.02]">
              <div className="bg-white dark:bg-[#0f172a] border border-slate-100 dark:border-white/5 rounded-2xl rounded-tl-sm p-4 shadow-sm mb-5 relative">
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                  👋 Halo! Ada yang bisa kami bantu? Anda bisa bertanya seputar PPDB atau informasi sekolah lainnya.
                </p>
              </div>
              
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-emerald-500/20"
              >
                <Send size={16} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                Mulai Percakapan
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Floating Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        // Bentuk rounded-2xl agar mirip screenshotmu
        className="w-14 h-14 md:w-16 md:h-16 bg-emerald-500 hover:bg-emerald-600 rounded-2xl shadow-xl shadow-emerald-500/30 flex items-center justify-center text-white transition-colors relative group"
      >
        <motion.div
          animate={{ rotate: open ? 90 : 0 }}
          transition={{ duration: 0.2 }}
        >
          {open ? (
            <X size={28} strokeWidth={2} />
          ) : (
            // Ikon MessageSquare dari Lucide
            <MessageCircleDashedIcon size={30} strokeWidth={2} className="group-hover:scale-110 transition-transform" />
          )}
        </motion.div>
        
        {/* Notification Dot */}
        {!open && (
          <span className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 border-[3px] border-white dark:border-[#020617] rounded-full text-white text-[11px] flex items-center justify-center font-bold shadow-sm">
            1
          </span>
        )}
      </motion.button>

    </div>
  );
}