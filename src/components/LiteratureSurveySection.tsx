import { motion } from "motion/react";
import { CheckCircle2, Layers } from "lucide-react";
import { LITERATURE_SURVEY } from "../data/paperData";
import { SectionWrapper } from "./ui/SectionWrapper";
import { BorderBeamCard } from "./ui/MagicPrimitives";

export function LiteratureSurveySection() {
  return (
    <SectionWrapper
      id="literature"
      sectionNumber="02"
      eyebrow="Literature Survey"
      title="Machine Learning Approaches Reviewed in the Manuscript"
      subtitle="Comparative synthesis of Section II (Related Work), contrasting prior single-metric surrogates against our joint Random Forest framework for 915 MHz microstrip patch antennas."
      className="bg-white"
    >
      {/* Desktop structured IEEE comparison table */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45 }}
        className="hidden md:block overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-[0_8px_28px_-14px_rgba(11,31,58,0.14)]"
      >
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-[var(--color-navy)] text-xs font-semibold uppercase tracking-wider text-white">
              <th className="px-5 py-4 w-28">Ref.</th>
              <th className="px-5 py-4 w-56">Approach / Method</th>
              <th className="px-5 py-4">Application / Focus</th>
              <th className="px-5 py-4">Reported Strength</th>
              <th className="px-5 py-4">Gap / Context in Study</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border)] text-sm">
            {LITERATURE_SURVEY.map((item) => {
              const isRandomForest = item.method.includes("Random Forest");
              return (
                <tr
                  key={item.method}
                  className={
                    isRandomForest
                      ? "bg-[var(--color-ieee-blue-soft)]/55 transition-colors hover:bg-[var(--color-ieee-blue-soft)]/80"
                      : "transition-colors hover:bg-[var(--color-bg)]"
                  }
                >
                  <td className="px-5 py-4 font-mono text-xs font-semibold text-[var(--color-ieee-blue)]">
                    {item.refs}
                  </td>
                  <td className="px-5 py-4 font-display font-bold text-[var(--color-navy)]">
                    <div className="flex items-center gap-2">
                      <span>{item.method}</span>
                      {isRandomForest && (
                        <span className="rounded bg-[var(--color-purple)] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                          Adopted
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-4 text-[var(--color-text)]">{item.focus}</td>
                  <td className="px-5 py-4 text-[var(--color-text-muted)]">{item.keyOutcome}</td>
                  <td className="px-5 py-4 text-[var(--color-text-muted)]">
                    {item.limitationOrNote}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </motion.div>

      {/* Mobile card layout */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {LITERATURE_SURVEY.map((item, idx) => (
          <BorderBeamCard
            key={item.method}
            accent={item.method.includes("Random Forest") ? "purple" : "blue"}
            delay={idx * 0.04}
            className="p-5"
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-mono text-xs font-semibold text-[var(--color-ieee-blue)]">
                {item.refs}
              </span>
              {item.method.includes("Random Forest") && (
                <span className="rounded bg-[var(--color-purple)] px-2 py-0.5 text-[10px] font-semibold uppercase text-white">
                  Adopted
                </span>
              )}
            </div>
            <h3 className="font-display text-base font-bold text-[var(--color-navy)]">
              {item.method}
            </h3>
            <p className="mt-1 text-xs font-medium text-[var(--color-text)]">{item.focus}</p>
            <p className="mt-2 text-xs text-[var(--color-text-muted)]">{item.keyOutcome}</p>
            <p className="mt-1.5 border-t border-[var(--color-border)] pt-2 text-xs text-[var(--color-text-muted)]">
              {item.limitationOrNote}
            </p>
          </BorderBeamCard>
        ))}
      </div>

      {/* Research Gap Callout */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, delay: 0.1 }}
        className="mt-8 rounded-2xl border border-[var(--color-purple)]/25 bg-[var(--color-purple-soft)]/50 p-6"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--color-purple)] text-white">
              <Layers className="h-4.5 w-4.5" />
            </span>
            <div>
              <h3 className="font-display text-base font-bold text-[var(--color-navy)]">
                Identified Research Gap & Contribution
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[var(--color-text-muted)]">
                Many prior ML antenna studies optimize a single target parameter or face tuning and
                scaling constraints on large simulation datasets. This study simultaneously models
                bandwidth, gain, and radiation-pattern class for a 915 MHz microstrip patch antenna
                while quantifying physical parameter importance.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 rounded-xl border border-[var(--color-purple)]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[var(--color-navy)]">
            <CheckCircle2 className="h-4 w-4 text-[var(--color-purple)]" />
            <span>Multi-Metric RF Surrogate</span>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}

