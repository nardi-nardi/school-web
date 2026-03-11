import PPDBHero from "@/components/ppdb/PPDBHero";
import JalurSection from "@/components/ppdb/JalurSection";
import PersyaratanSection from "@/components/ppdb/PersyaratanSection";
import AlurSection from "@/components/ppdb/AlurSection";
import FAQSection from "@/components/ppdb/FAQSection";

export default function PPDBPage() {
  return (
    <main className="bg-white dark:bg-[#020617] transition-colors duration-500">
      <PPDBHero />
      <JalurSection />
      <PersyaratanSection />
      <AlurSection />
      <FAQSection />
    </main>
  );
}