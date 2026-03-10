"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Trophy, Users, GraduationCap, BookOpen } from "lucide-react";

const stats = [
  { icon: Users, value: 1200, suffix: "+", label: "Siswa Aktif", color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10" },
  { icon: GraduationCap, value: 85, suffix: "+", label: "Guru & Staff", color: "text-indigo-600 dark:text-indigo-400", bg: "bg-indigo-50 dark:bg-indigo-500/10" },
  { icon: Trophy, value: 200, suffix: "+", label: "Prestasi", color: "text-cyan-600 dark:text-cyan-400", bg: "bg-cyan-50 dark:bg-cyan-500/10" },
  { icon: BookOpen, value: 32, suffix: "", label: "Tahun Dedikasi", color: "text-purple-600 dark:text-purple-400", bg: "bg-purple-50 dark:bg-purple-500/10" },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const frameDuration = 1000 / 60;
    const totalFrames = Math.round(duration / frameDuration);
    let frame = 0;
    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const currentCount = Math.round(target * (1 - Math.pow(2, -10 * progress)));
      if (frame === totalFrames) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(currentCount);
      }
    }, frameDuration);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref} className="tabular-nums">{count.toLocaleString("id-ID")}{suffix}</span>;
}

export default function StatsCounter() {
  return (
    <section className="pt-8 pb-24 md:pb-32 bg-white dark:bg-[#020617] transition-colors duration-500 relative z-10">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Header - Font diperhalus menjadi font-bold */}
        <div className="text-center mb-16 md:mb-20">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em] mb-3 block">
            Sekilas Angka
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Kepercayaan yang Kami Jaga
          </h2>
          <div className="w-12 h-1 bg-blue-600 dark:bg-blue-500 mx-auto mt-6 rounded-full" />
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
              className="group relative flex flex-col items-center text-center p-8 md:p-10 rounded-[2rem] bg-white dark:bg-white/[0.02] border border-slate-100 dark:border-white/10 shadow-lg shadow-slate-200/50 dark:shadow-none hover:shadow-2xl hover:shadow-blue-500/10 dark:hover:shadow-blue-500/5 hover:-translate-y-2 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/50 to-transparent dark:from-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className={`w-16 h-16 mx-auto rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 relative z-10`}>
                <stat.icon size={32} strokeWidth={2} />
              </div>
              
              {/* Angka diubah dari font-black menjadi font-bold agar tidak terlalu tebal */}
              <div className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight relative z-10">
                <CountUp target={stat.value} suffix={stat.suffix} />
              </div>
              
              {/* Label diubah menjadi font-medium dengan jarak huruf sedikit lebih renggang */}
              <p className="text-[11px] md:text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-[0.15em] relative z-10">
                {stat.label}
              </p>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}