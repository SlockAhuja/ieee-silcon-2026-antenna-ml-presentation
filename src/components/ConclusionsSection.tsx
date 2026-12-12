import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { CONCLUSIONS } from "../data/paperData";
import { SectionWrapper } from "./ui/SectionWrapper";
import { BorderBeamCard } from "./ui/MagicPrimitives";

export function ConclusionsSection() {
  return (
    <SectionWrapper
      id="conclusions"
      sectionNumber="06"
      eyebrow="Conclusions"
      title="Research Contributions & Empirical Conclusions"
      subtitle="Core conclusions directly established in Section VI of the accepted IEEE SILCON 2026 manuscript."
      className="bg-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="mb-8 rounded-2xl border border-[var(--color-ieee-blue)]/25 bg-[var(--color-ieee-blue-soft)]/50 p-6 sm:p-7"
      >
        <p className="font-academic text-base sm:text-lg leading-relaxed text-[var(--color-navy)]">
          {CONCLUSIONS.summary}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {CONCLUSIONS.contributions.map((item, idx) => (
          <BorderBeamCard
            key={item.title}
            accent={idx === 2 ? "purple" : idx % 2 === 0 ? "blue" : "navy"}
            delay={idx * 0.05}
            className={`p-6 ${idx === 4 ? "md:col-span-2 lg:col-span-2" : ""}`}
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-ieee-blue)]" />
              <div>
                <h3 className="font-display text-base font-bold text-[var(--color-navy)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {item.detail}
                </p>
              </div>
            </div>
          </BorderBeamCard>
        ))}
      </div>
    </SectionWrapper>
  );
}

