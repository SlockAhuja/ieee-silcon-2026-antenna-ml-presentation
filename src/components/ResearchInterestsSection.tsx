import { motion } from "motion/react";
import { Atom, Cpu, Orbit, Radio, Radar, Wifi } from "lucide-react";
import { RESEARCH_INTERESTS } from "../data/portfolioData";
import { SectionWrapper } from "./ui/SectionWrapper";

const INTEREST_ICONS = [Cpu, Orbit, Wifi, Radar, Radio, Atom];

export function ResearchInterestsSection() {
  return (
    <SectionWrapper
      id="research-interests"
      sectionNumber="04"
      eyebrow="Research Interests"
      title="Interdisciplinary Focus Areas"
      subtitle="Core technical domains spanning machine intelligence, electromagnetic hardware, IoT sensor links, and next-generation 6G communication architectures."
      className="bg-white"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {RESEARCH_INTERESTS.map((domain, idx) => {
          const Icon = INTEREST_ICONS[idx % INTEREST_ICONS.length];
          return (
            <motion.div
              key={domain.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]/65 p-6 transition-all hover:border-[var(--color-ieee-blue)]/45 hover:bg-white hover:shadow-sm"
            >
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[var(--color-border)] text-[var(--color-ieee-blue)] shadow-xs">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-[var(--color-navy)]">
                  {domain.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {domain.description}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-[var(--color-border)]/70">
                {domain.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-white border border-[var(--color-border)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--color-navy)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
