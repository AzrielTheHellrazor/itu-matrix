import { Hero } from "@/components/hero";
import { AboutSection } from "@/components/about-section";
import { MaterialsShowcase } from "@/components/materials-showcase";
import { TeamSection } from "@/components/team-section";
import { ContactSection } from "@/components/contact-section";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <MaterialsShowcase />
      <TeamSection />
      <ContactSection />
    </>
  );
}
