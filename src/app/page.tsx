import { Navbar } from "@/components/Navbar";
import { CustomCursor } from "@/components/CustomCursor";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { KineticMarquee } from "@/components/KineticMarquee";
import { SelectedWorkSection } from "@/components/SelectedWorkSection";
import { BlogSection } from "@/components/BlogSection";
import { FooterSection } from "@/components/FooterSection";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#F7F7F5] text-[#081740]">
      <CustomCursor />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <KineticMarquee variant="lime" />
        <SelectedWorkSection />
        <BlogSection />
        <KineticMarquee variant="closing" />
      </main>
      <FooterSection />
    </div>
  );
}
