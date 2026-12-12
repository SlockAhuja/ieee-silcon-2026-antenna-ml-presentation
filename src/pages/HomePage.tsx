import { motion } from "motion/react";
import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { ResearchOverviewSection } from "../components/ResearchOverviewSection";
import { LiteratureSurveySection } from "../components/LiteratureSurveySection";
import { MethodologySection } from "../components/MethodologySection";
import { ResultsSection } from "../components/ResultsSection";
import { PresentationSection } from "../components/PresentationSection";
import { ConclusionsSection } from "../components/ConclusionsSection";
import { ReferencesSection } from "../components/ReferencesSection";
import { ClosingSection } from "../components/ClosingSection";

export function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
      className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]"
    >
      <Navbar />
      <main>
        <HeroSection />
        <ResearchOverviewSection />
        <LiteratureSurveySection />
        <MethodologySection />
        <ResultsSection />
        <PresentationSection />
        <ConclusionsSection />
        <ReferencesSection />
      </main>
      <ClosingSection />
    </motion.div>
  );
}

