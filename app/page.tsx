import HeroSection from "@/components/home/HeroSection";
import NewsPreview from "@/components/home/NewsPreview";
import StatsCounter from "@/components/home/StatsCounter";

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsCounter />
      <NewsPreview />
    </>
  );
}