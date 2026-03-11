import AkademikHero from "@/components/akademik/AkademikHero";
import EkstrakurikulerSection from "@/components/akademik/EkstrakulikulerSection";
import JurusanSection from "@/components/akademik/JurusanSection";
import KalenderSection from "@/components/akademik/KalenderSection";
import KurikulumSection from "@/components/akademik/KurikulumSection";


export default function AkademikPage() {
  return (
    <main className="bg-white dark:bg-[#020617] transition-colors duration-500">
      <AkademikHero />
      <JurusanSection />
      <KurikulumSection />
      <EkstrakurikulerSection />
      <KalenderSection />
    </main>
  );
}