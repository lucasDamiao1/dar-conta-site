import { AudienceSection } from "@/components/landing/AudienceSection";
import { ConceptSection } from "@/components/landing/ConceptSection";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { ProfessionalsSection } from "@/components/landing/ProfessionalsSection";
import { SpaceSection } from "@/components/landing/SpaceSection";
import { ValuesSection } from "@/components/landing/ValuesSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ConceptSection />
        <ValuesSection />
        <ProfessionalsSection />
        <AudienceSection />
        <HowItWorksSection />
        <SpaceSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
