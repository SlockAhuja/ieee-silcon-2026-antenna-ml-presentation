import { motion } from "motion/react";
import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { AboutResearchSection } from "../components/AboutResearchSection";
import { FeaturedNTNSection } from "../components/FeaturedNTNSection";
import { SilconPaperSection } from "../components/SilconPaperSection";
import { ResearchInterestsSection } from "../components/ResearchInterestsSection";
import { ResearcherProfilesSection } from "../components/ResearcherProfilesSection";
import { PublicationsSection } from "../components/PublicationsSection";
import { ContactSection } from "../components/ContactSection";

export function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="min-h-screen bg-white text-[var(--color-text)]"
    >
      <Navbar />
      <main>
        <HeroSection />
        <AboutResearchSection />
        <FeaturedNTNSection />
        <SilconPaperSection />
        <ResearchInterestsSection />
        <ResearcherProfilesSection />
        <PublicationsSection />
      </main>
      <ContactSection />
    </motion.div>
  );
}
