import PrestasiHero from "@/components/prestasi/PrestasiHero";
import PrestasiGrid from "@/components/prestasi/PrestasiGrid";
import AlumniSection from "@/components/prestasi/AlumniSection";

export default function PrestasiPage() {
  return (
    <main className="bg-white dark:bg-[#020617] transition-colors duration-500">
      <PrestasiHero />
      <PrestasiGrid />
      <AlumniSection />
    </main>
  );
}