import { Navbar } from "@/components/Navbar";
import { CustomCursor } from "@/components/CustomCursor";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { VisualGallerySection } from "@/components/VisualGallerySection";
import { KineticMarquee } from "@/components/KineticMarquee";
import { SelectedWorkSection } from "@/components/SelectedWorkSection";
import { FooterSection } from "@/components/FooterSection";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-white text-[#081740]">
      <CustomCursor />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <VisualGallerySection />
        <KineticMarquee variant="lime" />
        <SelectedWorkSection />
        <KineticMarquee variant="closing" />
      </main>
      <FooterSection />
    </div>
  );
}
