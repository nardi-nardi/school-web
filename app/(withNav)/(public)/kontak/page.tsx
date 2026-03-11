import KontakForm from "@/components/kontak/KontakForm";
import KontakHero from "@/components/kontak/KontakHero";
import KontakInfo from "@/components/kontak/KontakInfo";
import KontakMap from "@/components/kontak/KontakMap";

export const metadata = {
  title: "Kontak — SMAN 1 Nama Kota",
  description: "Hubungi SMAN 1 Nama Kota untuk informasi seputar PPDB, akademik, dan lainnya.",
};

export default function KontakPage() {
  return (
    <>
      <KontakHero />
      <KontakInfo />
      <KontakForm />
      <KontakMap />
    </>
  );
}