import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, BookMarked, Check, Code2, Copy, FileText, Globe } from "lucide-react";
import { PAPER_META, REFERENCES, type ReferenceItem } from "../data/paperData";
import { FEATURED_NTN_PAPER, PORTFOLIO_LINKS } from "../data/portfolioData";
import { SectionWrapper } from "./ui/SectionWrapper";

type CategoryFilter = "all" | ReferenceItem["category"];

const CATEGORY_TABS: { key: CategoryFilter; label: string }[] = [
  { key: "all", label: "All (22)" },
  { key: "ml-antenna", label: "ML & Antennas" },
  { key: "methodology", label: "ML & HFSS Tools" },
  { key: "substrate", label: "Flexible Substrates" },
  { key: "theory", label: "Antenna Theory" },
];

export function PublicationsSection() {
  const [filter, setFilter] = useState<CategoryFilter>("all");
  const [showRefs, setShowRefs] = useState(true);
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
      id="publications"
      sectionNumber="06"
      eyebrow="Publications & Research Work"
      title="Conference Papers & IEEE Manuscript Bibliography"
      subtitle="Primary IEEE conference milestones alongside the full 22-reference IEEE bibliography from the accepted SILCON 2026 manuscript."
      className="bg-white"
    >
      {/* Featured Conference Publications */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 mb-10">
        <motion.article
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] p-6"
        >
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="rounded bg-[var(--color-navy)] px-2.5 py-0.5 text-white">
                {PAPER_META.conferenceShort}
              </span>
              <span className="rounded bg-[var(--color-ieee-blue-soft)] px-2.5 py-0.5 text-[var(--color-ieee-blue)]">
                Paper ID: {PAPER_META.paperId}
              </span>
            </div>
            <h3 className="mt-3 font-display text-lg font-bold text-[var(--color-navy)]">
              {PAPER_META.title}
            </h3>
            <p className="mt-2 text-xs text-[var(--color-text-muted)]">
              S. Ahuja, P. K. Sharma, R. Jangid, and D. Bhargava · {PAPER_META.conferenceFull}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
              Random Forest regression and classification framework trained on ~10,000 HFSS
              simulations for a 915 MHz microstrip patch antenna (bandwidth R² ≈ 0.996; gain R² =
              -0.148).
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5 pt-4 border-t border-[var(--color-border)]">
            <a
              href={PORTFOLIO_LINKS.silconGithubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border-strong)] bg-white px-3.5 py-2 text-xs font-semibold text-[var(--color-navy)] hover:border-[var(--color-ieee-blue)] hover:text-[var(--color-ieee-blue)]"
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>GitHub Repository</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PAPER_META.slidesPdfPath}
              download
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-ieee-blue-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--color-ieee-blue)] hover:bg-[var(--color-ieee-blue)] hover:text-white transition-colors"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Conference Deck (PDF)</span>
            </a>
          </div>
        </motion.article>

        <motion.article
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, delay: 0.06 }}
          className="flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] p-6"
        >
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="rounded bg-[var(--color-navy)] px-2.5 py-0.5 text-white">
                IEEE ACROSET 2026
              </span>
              <span className="rounded bg-[var(--color-ieee-blue-soft)] px-2.5 py-0.5 text-[var(--color-ieee-blue)]">
                First 6G NTN Milestone
              </span>
            </div>
            <h3 className="mt-3 font-display text-lg font-bold text-[var(--color-navy)]">
              {FEATURED_NTN_PAPER.title}
            </h3>
            <p className="mt-2 text-xs text-[var(--color-text-muted)]">
              {FEATURED_NTN_PAPER.authors} · {FEATURED_NTN_PAPER.conference}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
              AI-enabled resource management and intelligent allocation for integrating
              Non-Terrestrial Networks into next-generation 6G communication systems.
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5 pt-4 border-t border-[var(--color-border)]">
            <a
              href={FEATURED_NTN_PAPER.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-navy)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[var(--color-ieee-blue)] transition-colors"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>Research Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={FEATURED_NTN_PAPER.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border-strong)] bg-white px-3.5 py-2 text-xs font-semibold text-[var(--color-navy)] hover:border-[var(--color-ieee-blue)] hover:text-[var(--color-ieee-blue)]"
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>GitHub Repository</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.article>
      </div>

      {/* IEEE SILCON 2026 Accepted Manuscript Bibliography */}
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]/70 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BookMarked className="h-4.5 w-4.5 text-[var(--color-ieee-blue)]" />
            <h3 className="font-display text-base sm:text-lg font-bold text-[var(--color-navy)]">
              IEEE SILCON 2026 Manuscript References ([1]–[22])
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setShowRefs((p) => !p)}
            className="rounded-lg border border-[var(--color-border-strong)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--color-navy)] hover:border-[var(--color-ieee-blue)] cursor-pointer"
          >
            {showRefs ? "Collapse Bibliography" : "Expand All 22 References"}
          </button>
        </div>

        {showRefs && (
          <div className="mt-5">
            <div className="mb-4 flex flex-wrap gap-2">
              {CATEGORY_TABS.map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilter(tab.key)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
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

            <ol className="space-y-2.5 max-h-[460px] overflow-y-auto thin-scrollbar pr-1">
              {visibleRefs.map((ref) => (
                <li
                  key={ref.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-[var(--color-border)] bg-white p-3.5"
                >
                  <div className="flex items-start gap-3 text-xs sm:text-sm">
                    <span className="mt-0.5 inline-flex min-w-[2.1rem] justify-center rounded bg-[var(--color-bg)] px-1.5 py-0.5 font-mono text-xs font-bold text-[var(--color-ieee-blue)] border border-[var(--color-border)]">
                      [{ref.id}]
                    </span>
                    <p className="leading-relaxed text-[var(--color-text)]">{ref.citation}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => copyCitation(ref)}
                    aria-label={`Copy IEEE citation [${ref.id}]`}
                    className="shrink-0 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-1.5 text-[var(--color-text-muted)] hover:border-[var(--color-ieee-blue)] hover:text-[var(--color-ieee-blue)] cursor-pointer"
                    title="Copy IEEE citation"
                  >
                    {copiedId === ref.id ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </SectionWrapper>
  );
}
