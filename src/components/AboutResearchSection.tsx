import { motion } from "motion/react";
import { Compass, Cpu, ShieldCheck } from "lucide-react";
import { ABOUT_RESEARCH } from "../data/portfolioData";
import { SectionWrapper } from "./ui/SectionWrapper";

const PILLAR_ICONS = [Cpu, Compass, ShieldCheck];

export function AboutResearchSection() {
  return (
    <SectionWrapper
      id="about"
      sectionNumber="01"
      eyebrow="About the Research"
      title="Bridging Electromagnetic Engineering & Intelligent Wireless Networks"
      subtitle="A research portfolio combining full-wave antenna surrogate modeling and AI-enabled resource management for next-generation IoT and 6G systems."
      className="bg-[var(--color-bg)]"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.42 }}
          className="rounded-2xl border border-[var(--color-border)] bg-white p-6 sm:p-8 shadow-sm lg:col-span-6"
        >
          <p className="font-academic text-lg leading-relaxed text-[var(--color-navy)]">
            {ABOUT_RESEARCH.lead}
          </p>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
            {ABOUT_RESEARCH.narrative}
          </p>
        </motion.div>

        <div className="space-y-4 lg:col-span-6">
          {ABOUT_RESEARCH.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="flex items-start gap-4 rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-sm transition-colors hover:border-[var(--color-ieee-blue)]/40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-ieee-blue-soft)] text-[var(--color-ieee-blue)]">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-[var(--color-navy)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {pillar.detail}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
