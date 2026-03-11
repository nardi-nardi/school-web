import { notFound } from "next/navigation";
import { beritaList } from "@/data/berita";
import BeritaRelated from "@/components/berita/BeritaRelated";
import { Calendar, Clock, User, ChevronRight } from "lucide-react";
import Link from "next/link";

export function generateStaticParams() {
  return beritaList.map((b) => ({ slug: b.slug }));
}

// 1. Tambahkan 'async' dan ubah tipe params menjadi Promise
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params; // 2. Await params di sini
  const berita = beritaList.find((b) => b.slug === resolvedParams.slug);
  
  if (!berita) return {};
  
  return {
    title: `${berita.judul} — SMAN 1`,
    description: berita.ringkasan,
  };
}

// 3. Tambahkan 'async' dan ubah tipe params menjadi Promise
export default async function BeritaDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params; // 4. Await params di sini
  const berita = beritaList.find((b) => b.slug === resolvedParams.slug);
  
  if (!berita) notFound();
  return (
    <>
      {/* Hero detail */}
      <section className="pt-12 md:pt-16 pb-12 bg-white dark:bg-[#020617]">
        <div className="w-full max-w-4xl mx-auto px-6 md:px-8">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500 font-semibold mb-6">
            <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Beranda</Link>
            <ChevronRight size={12} />
            <Link href="/berita" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Berita</Link>
            <ChevronRight size={12} />
            <span className="text-slate-600 dark:text-slate-300 truncate max-w-[200px]">{berita.judul}</span>
          </div>

          {/* Badge */}
          <span className={`inline-block text-[10px] font-black uppercase tracking-widest text-white px-3 py-1.5 rounded-full mb-4 ${berita.badgeBg}`}>
            {berita.kategori}
          </span>

          {/* Judul */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter leading-none text-slate-900 dark:text-white mb-5">
            {berita.judul}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-400 dark:text-slate-500 mb-8 pb-8 border-b border-slate-100 dark:border-white/10">
            <div className="flex items-center gap-1.5">
              <Calendar size={13} />
              {berita.tanggal}
            </div>
            <div className="flex items-center gap-1.5">
              <Clock size={13} />
              {berita.readTime} baca
            </div>
            <div className="flex items-center gap-1.5">
              <User size={13} />
              {berita.penulis}
            </div>
          </div>

          {/* Thumbnail */}
          <div className={`relative w-full h-56 md:h-72 rounded-[2rem] overflow-hidden mb-10 ${berita.gradientBg}`}>
            <div className="absolute inset-0 flex items-center justify-center opacity-20">
              <berita.icon size={96} className="text-white" />
            </div>
          </div>

          {/* Konten */}
          <div className="prose prose-slate dark:prose-invert max-w-none prose-p:text-slate-600 dark:prose-p:text-slate-400 prose-p:leading-relaxed prose-p:font-medium prose-headings:tracking-tight">
            {berita.konten.split("\n\n").map((para, i) => (
              <p key={i} className="text-base text-slate-600 dark:text-slate-400 font-medium leading-relaxed mb-5">
                {para}
              </p>
            ))}
          </div>

          {/* Back */}
          <div className="mt-12 pt-8 border-t border-slate-100 dark:border-white/10">
            <Link
              href="/berita"
              className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 dark:text-blue-400 hover:gap-3 transition-all"
            >
            Kembali ke Semua Berita
            </Link>
          </div>
        </div>
      </section>

      <BeritaRelated currentSlug={berita.slug} kategori={berita.kategori} />
    </>
  );
}