import BeritaHero from "@/components/berita/BeritaHero";
import BeritaGrid from "@/components/berita/BeritaGrid";

export const metadata = {
  title: "Berita & Pengumuman — SMAN 1",
  description: "Informasi terkini seputar kegiatan, prestasi, dan pengumuman resmi SMAN 1.",
};

export default function BeritaPage() {
  return (
    <>
      <BeritaHero />
      <BeritaGrid />
    </>
  );
}