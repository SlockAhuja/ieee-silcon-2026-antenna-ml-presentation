import { useState } from "react";
import { motion } from "motion/react";
import { BookMarked, Check, Copy } from "lucide-react";
import { REFERENCES, type ReferenceItem } from "../data/paperData";
import { SectionWrapper } from "./ui/SectionWrapper";

type CategoryFilter = "all" | ReferenceItem["category"];

const CATEGORY_TABS: { key: CategoryFilter; label: string }[] = [
  { key: "all", label: "All (22)" },
  { key: "ml-antenna", label: "ML & Antennas" },
  { key: "methodology", label: "ML & HFSS Tools" },
  { key: "substrate", label: "Flexible Substrates" },
  { key: "theory", label: "Antenna Theory" },
];

export function ReferencesSection() {
  const [filter, setFilter] = useState<CategoryFilter>("all");
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const visibleRefs =
    filter === "all" ? REFERENCES : REFERENCES.filter((r) => r.category === filter);

  const copyCitation = async (ref: ReferenceItem) => {
    try {
      await navigator.clipboard.writeText(`[${ref.id}] ${ref.citation}`);
      setCopiedId(ref.id);
      setTimeout(() => setCopiedId((curr) => (curr === ref.id ? null : curr)), 1800);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <SectionWrapper
      id="references"
      sectionNumber="07"
      eyebrow="References"
      title="IEEE Bibliography from the Accepted Manuscript"
      subtitle="All 22 citations reproduced strictly in IEEE reference style matching the accepted IEEE SILCON 2026 paper."
    >
      {/* Category filter bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {CATEGORY_TABS.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[var(--color-navy)] text-white"
                    : "border border-[var(--color-border)] bg-white text-[var(--color-text-muted)] hover:border-[var(--color-ieee-blue)] hover:text-[var(--color-navy)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)]">
          <BookMarked className="h-4 w-4 text-[var(--color-ieee-blue)]" />
          <span>Showing {visibleRefs.length} of {REFERENCES.length} IEEE citations</span>
        </div>
      </div>

      {/* Reference list */}
      <ol className="space-y-3">
        {visibleRefs.map((ref) => (
          <motion.li
            key={ref.id}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.3 }}
            className="flex items-start justify-between gap-4 rounded-xl border border-[var(--color-border)] bg-white p-4 transition-colors hover:border-[var(--color-border-strong)]"
          >
            <div className="flex items-start gap-3.5 text-sm">
              <span className="mt-0.5 inline-flex min-w-[2.2rem] justify-center rounded-md bg-[var(--color-bg)] px-2 py-0.5 font-mono text-xs font-bold text-[var(--color-ieee-blue)] border border-[var(--color-border)]">
                [{ref.id}]
              </span>
              <p className="leading-relaxed text-[var(--color-text)]">{ref.citation}</p>
            </div>

            <button
              type="button"
              onClick={() => copyCitation(ref)}
              aria-label={`Copy IEEE citation [${ref.id}]`}
              className="shrink-0 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-2 text-[var(--color-text-muted)] hover:border-[var(--color-ieee-blue)] hover:text-[var(--color-ieee-blue)] transition-colors cursor-pointer"
              title="Copy IEEE citation"
            >
              {copiedId === ref.id ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
          </motion.li>
        ))}
      </ol>
    </SectionWrapper>
  );
}

