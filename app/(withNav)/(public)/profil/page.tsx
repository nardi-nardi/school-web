import AkreditasiSection from "@/components/profil/AkreditasiSection";
import ProfilHero from "@/components/profil/ProfilHero";
import SejarahSection from "@/components/profil/SejarahSection";
import StrukturSection from "@/components/profil/StrukturSection";
import VisiMisiSection from "@/components/profil/VisiMisiSection";



export default function ProfilPage() {
  return (
    <>
      <ProfilHero />
      <SejarahSection />
      <VisiMisiSection />
      <StrukturSection />
      <AkreditasiSection />
      {/* <SejarahSection />
      <VisiMisiSection />
      <StrukturSection />
      <AkreditasiSection /> */}
    </>
  );
}