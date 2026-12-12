import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Database,
  Download,
  Expand,
  FileText,
  Gauge,
  Presentation,
  RadioTower,
  SlidersHorizontal,
  Waves,
  X,
} from "lucide-react";
import {
  AUTHORS,
  CONCLUSIONS,
  GAIN_CORRELATIONS,
  LITERATURE_SURVEY,
  PAPER_META,
  RESEARCH_OVERVIEW,
  WORKFLOW_STAGES,
} from "../data/paperData";
import { SectionWrapper } from "./ui/SectionWrapper";

type PaperTab = "overview" | "methodology" | "results";

const TAB_OPTIONS: { id: PaperTab; label: string }[] = [
  { id: "overview", label: "1. Motivation & HFSS Dataset" },
  { id: "methodology", label: "2. Methodology & Literature" },
  { id: "results", label: "3. Results & Contributions" },
];

const STAGE_ICONS = [SlidersHorizontal, Waves, Database, Cpu, Gauge, CheckCircle2];

const CORRELATION_BARS = [
  { label: "Height (mm)", value: 0.27 },
  { label: "Ground Length (mm)", value: 0.26 },
  { label: "Patch Length (mm)", value: 0.24 },
  { label: "Ground Width (mm)", value: 0.22 },
  { label: "Patch Width (mm)", value: 0.20 },
  { label: "Substrate Type", value: 0.18 },
  { label: "Loss Tangent (tan δ)", value: -0.06 },
  { label: "Dielectric Constant (εr)", value: -0.27 },
];

const ALL_MANUSCRIPT_FIGURES = [
  {
    src: "/figures/fig1.png",
    title: "Fig. 1. Machine Learning-Based Antenna Optimization Pipeline",
    note: "End-to-end HFSS data generation, preprocessing, and multi-target prediction structure.",
  },
  {
    src: "/figures/fig2.png",
    title: "Fig. 2. Antenna Performance Prediction Cycle",
    note: "Iterative ML workflow covering preprocessing, model selection, training, evaluation, and feature importance.",
  },
  {
    src: "/figures/fig4.png",
    title: "Fig. 4. Actual vs Predicted Bandwidth",
    note: "Nearly linear alignment across test samples (R² ≈ 0.996), driven by substrate height and dielectric constant.",
  },
  {
    src: "/figures/fig5.png",
    title: "Fig. 5. Feature Importance Ranking",
    note: "Substrate height is the most influential parameter, followed by patch width and patch length.",
  },
  {
    src: "/figures/fig3.png",
    title: "Fig. 3. Feature Correlation Matrix",
    note: "High collinearity among geometric dimensions (~0.92–0.99) alongside weak linear correlation with EstimatedGain_dBi.",
  },
  {
    src: "/figures/fig6.png",
    title: "Fig. 6. Error Distribution (Gain)",
    note: "Residual distribution across unseen gain predictions (R² = -0.148), reflecting complex interacting field effects.",
  },
];

export function SilconPaperSection() {
  const [activeTab, setActiveTab] = useState<PaperTab>("overview");
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [showFullAbstract, setShowFullAbstract] = useState(false);
  const [zoomFig, setZoomFig] = useState<(typeof ALL_MANUSCRIPT_FIGURES)[number] | null>(null);

  const activeStage = WORKFLOW_STAGES[activeStageIndex];

  return (
    <SectionWrapper
      id="silcon-paper"
      sectionNumber="03"
      eyebrow="IEEE SILCON 2026 Accepted Research Paper"
      title={PAPER_META.title}
      subtitle="Paper ID 28 — Full technical breakdown from the accepted manuscript, including HFSS dataset design, six-stage Random Forest methodology, empirical results, and our nine-slide conference deck."
      className="bg-[var(--color-bg)]"
    >
      {/* Paper Metadata & Author Header Card */}
      <div className="mb-6 rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-[var(--color-navy)] px-2.5 py-1 text-xs font-semibold text-white">
              {PAPER_META.conferenceShort}
            </span>
            <span className="rounded-md bg-[var(--color-ieee-blue-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--color-ieee-blue)]">
              Paper ID: {PAPER_META.paperId}
            </span>
            <span className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-2.5 py-1 text-xs font-medium text-[var(--color-text-muted)]">
              915 MHz Microstrip Patch Antenna
            </span>
          </div>

          <div className="flex flex-wrap gap-2 text-xs text-[var(--color-text-muted)]">
            <span>Ansys HFSS · ~10,000 Samples · 80:20 Split</span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {AUTHORS.map((author) => (
            <div
              key={author.email}
              className="rounded-xl border border-[var(--color-border)]/80 bg-[var(--color-bg)] p-3.5"
            >
              <div className="font-display text-sm font-bold text-[var(--color-navy)]">
                {author.name}
              </div>
              <div className="mt-1 text-xs text-[var(--color-text-muted)] leading-snug">
                {author.institution}
              </div>
              <div className="text-[11px] text-[var(--color-text-muted)]">{author.location}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabbed Technical Exploration */}
      <div className="rounded-2xl border border-[var(--color-border)] bg-white shadow-sm overflow-hidden">
        <div
          role="tablist"
          aria-label="IEEE SILCON 2026 Paper Sections"
          className="flex flex-wrap gap-2 border-b border-[var(--color-border)] bg-[var(--color-bg)]/70 p-3 sm:p-4"
        >
          {TAB_OPTIONS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[var(--color-navy)] text-white shadow-sm"
                    : "bg-white text-[var(--color-text-muted)] border border-[var(--color-border)] hover:border-[var(--color-ieee-blue)] hover:text-[var(--color-navy)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="p-6 sm:p-8">
          <AnimatePresence mode="wait">
            {activeTab === "overview" && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="space-y-6"
              >
                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-5">
                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-ieee-blue)]">
                    <FileText className="h-4 w-4" />
                    <span>Accepted Manuscript Abstract</span>
                  </div>
                  <p
                    className={`font-academic text-base leading-relaxed text-[var(--color-text)] ${
                      showFullAbstract ? "" : "line-clamp-4"
                    }`}
                  >
                    {PAPER_META.abstract}
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowFullAbstract((p) => !p)}
                    className="mt-2.5 text-xs font-semibold text-[var(--color-ieee-blue)] hover:underline cursor-pointer"
                  >
                    {showFullAbstract ? "Show concise summary" : "Read complete abstract"}
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="rounded-xl border border-[var(--color-border)] p-5">
                    <h3 className="font-display text-base font-bold text-[var(--color-navy)]">
                      Research Motivation &amp; Problem Statement
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                      {RESEARCH_OVERVIEW.motivation}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                      {RESEARCH_OVERVIEW.problemStatement}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--color-border)] p-5">
                    <h3 className="font-display text-base font-bold text-[var(--color-navy)]">
                      HFSS-Based 915 MHz Antenna Dataset
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                      {RESEARCH_OVERVIEW.proposedFramework}
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                      <div className="rounded-lg bg-[var(--color-bg)] p-3 border border-[var(--color-border)]">
                        <div className="font-semibold text-[var(--color-navy)] mb-1">
                          Input Design Features
                        </div>
                        <ul className="space-y-1 text-[var(--color-text-muted)]">
                          <li>• Substrate Type (e.g., PTFE)</li>
                          <li>• Dielectric Constant (εr)</li>
                          <li>• Loss Tangent (tan δ)</li>
                          <li>• Substrate Height (mm)</li>
                          <li>• Patch &amp; Ground (W, L)</li>
                        </ul>
                      </div>
                      <div className="rounded-lg bg-[var(--color-bg)] p-3 border border-[var(--color-border)]">
                        <div className="font-semibold text-[var(--color-navy)] mb-1">
                          Predicted Outputs
                        </div>
                        <ul className="space-y-1 text-[var(--color-text-muted)]">
                          <li>• Gain (dB) — Regression</li>
                          <li>• Bandwidth (Hz) — Regression</li>
                          <li>• Radiation Pattern — Classification</li>
                          <li>• ~10,000 HFSS Simulations</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "methodology" && (
              <motion.div
                key="methodology"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="space-y-8"
              >
                {/* 6-Stage Interactive Pipeline */}
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-[var(--color-navy)]">
                      Six-Stage Machine Learning Workflow
                    </h3>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveStageIndex(
                            (p) => (p - 1 + WORKFLOW_STAGES.length) % WORKFLOW_STAGES.length,
                          )
                        }
                        className="rounded-lg border border-[var(--color-border)] px-3 py-1 text-xs font-semibold text-[var(--color-navy)] hover:bg-[var(--color-bg)] cursor-pointer"
                      >
                        Prev
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveStageIndex((p) => (p + 1) % WORKFLOW_STAGES.length)}
                        className="rounded-lg bg-[var(--color-ieee-blue)] px-3 py-1 text-xs font-semibold text-white hover:bg-[#174AD6] cursor-pointer"
                      >
                        Next
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-6">
                    {WORKFLOW_STAGES.map((stage, idx) => {
                      const Icon = STAGE_ICONS[idx % STAGE_ICONS.length];
                      const active = idx === activeStageIndex;
                      return (
                        <div key={stage.id} className="flex items-stretch">
                          <button
                            type="button"
                            onClick={() => setActiveStageIndex(idx)}
                            className={`flex w-full flex-col justify-between rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                              active
                                ? "border-[var(--color-ieee-blue)] bg-[var(--color-ieee-blue-soft)] ring-1 ring-[var(--color-ieee-blue)]/30"
                                : "border-[var(--color-border)] bg-[var(--color-bg)]/60 hover:bg-white"
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between">
                                <span className="text-[11px] font-bold text-[var(--color-ieee-blue)]">
                                  {stage.stepNumber}
                                </span>
                                <Icon className="h-3.5 w-3.5 text-[var(--color-navy)]" />
                              </div>
                              <div className="mt-1.5 font-display text-xs font-bold text-[var(--color-navy)]">
                                {stage.title}
                              </div>
                            </div>
                          </button>
                          {idx < WORKFLOW_STAGES.length - 1 && (
                            <div className="hidden lg:flex items-center px-0.5 text-[var(--color-border-strong)]">
                              <ChevronRight className="h-3.5 w-3.5" />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4">
                    <div className="text-xs font-semibold text-[var(--color-ieee-blue)]">
                      Stage {activeStage.stepNumber} · {activeStage.subtitle}
                    </div>
                    <div className="mt-1 font-display text-sm font-bold text-[var(--color-navy)]">
                      {activeStage.title}
                    </div>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[var(--color-text-muted)]">
                      {activeStage.detail}
                    </p>
                  </div>
                </div>

                {/* Manuscript Figs 1 & 2 */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {ALL_MANUSCRIPT_FIGURES.slice(0, 2).map((fig) => (
                    <figure
                      key={fig.src}
                      className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4"
                    >
                      <div className="relative flex items-center justify-center rounded-lg bg-white p-2 border border-[var(--color-border)]">
                        <img
                          src={fig.src}
                          alt={fig.title}
                          loading="lazy"
                          className="h-52 w-full object-contain"
                        />
                        <button
                          type="button"
                          onClick={() => setZoomFig(fig)}
                          className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md border border-[var(--color-border)] bg-white px-2 py-1 text-[11px] font-semibold text-[var(--color-navy)] shadow-sm hover:border-[var(--color-ieee-blue)] cursor-pointer"
                        >
                          <Expand className="h-3 w-3" />
                          <span>Zoom</span>
                        </button>
                      </div>
                      <figcaption className="mt-2.5 text-xs font-semibold text-[var(--color-navy)]">
                        {fig.title}
                      </figcaption>
                      <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">{fig.note}</p>
                    </figure>
                  ))}
                </div>

                {/* Literature Survey Summary Table */}
                <div>
                  <h3 className="font-display text-base font-bold text-[var(--color-navy)] mb-3">
                    Literature Context Reviewed in Manuscript (Section II)
                  </h3>
                  <div className="overflow-x-auto rounded-xl border border-[var(--color-border)]">
                    <table className="w-full border-collapse text-left text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-[var(--color-navy)] text-xs font-semibold uppercase tracking-wider text-white">
                          <th className="px-4 py-3">Ref.</th>
                          <th className="px-4 py-3">Method</th>
                          <th className="px-4 py-3">Focus</th>
                          <th className="px-4 py-3">Observation in Study</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--color-border)]">
                        {LITERATURE_SURVEY.map((row) => (
                          <tr
                            key={row.method}
                            className={
                              row.method.includes("Random Forest")
                                ? "bg-[var(--color-ieee-blue-soft)]/50"
                                : "bg-white"
                            }
                          >
                            <td className="px-4 py-3 font-mono text-xs font-semibold text-[var(--color-ieee-blue)]">
                              {row.refs}
                            </td>
                            <td className="px-4 py-3 font-semibold text-[var(--color-navy)]">
                              {row.method}
                            </td>
                            <td className="px-4 py-3 text-[var(--color-text-muted)]">
                              {row.focus}
                            </td>
                            <td className="px-4 py-3 text-[var(--color-text-muted)]">
                              {row.limitationOrNote}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "results" && (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="space-y-8"
              >
                {/* 3 Verified Metric Cards */}
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                  <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-5">
                    <div className="flex items-center justify-between text-xs font-semibold text-[var(--color-ieee-blue)]">
                      <span>Bandwidth Prediction</span>
                      <BarChart3 className="h-4 w-4" />
                    </div>
                    <div className="mt-2 font-display text-2xl font-bold text-[var(--color-navy)]">
                      R² ≈ 0.996
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-muted)]">
                      Random Forest Regressor captures the actual-vs-predicted bandwidth trend with
                      high fidelity, driven mainly by substrate height and dielectric constant.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-5">
                    <div className="flex items-center justify-between text-xs font-semibold text-[var(--color-navy)]">
                      <span>Gain Prediction</span>
                      <AlertCircle className="h-4 w-4" />
                    </div>
                    <div className="mt-2 font-display text-2xl font-bold text-[var(--color-navy)]">
                      R² = -0.148
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-muted)]">
                      Negative R² reveals poor regression predictability on unseen test data because
                      gain depends on coupled electromagnetic field distributions and boundary
                      conditions not directly represented in tabular features.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-5">
                    <div className="flex items-center justify-between text-xs font-semibold text-[var(--color-ieee-blue)]">
                      <span>Radiation-Pattern Classification</span>
                      <RadioTower className="h-4 w-4" />
                    </div>
                    <div className="mt-2 font-display text-xl font-bold text-[var(--color-navy)]">
                      High Predictive Separation
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-muted)]">
                      The Random Forest Classifier effectively distinguishes predefined
                      radiation-pattern classes across structured HFSS-derived parameters.
                    </p>
                  </div>
                </div>

                {/* Correlation Diagnostics */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-5 lg:col-span-6">
                    <h4 className="font-display text-sm font-bold text-[var(--color-navy)]">
                      Pearson Correlation with Estimated Gain (dBi) — Fig. 3
                    </h4>
                    <div className="mt-4 space-y-2.5">
                      {CORRELATION_BARS.map((bar) => {
                        const widthPct = (Math.abs(bar.value) / 0.35) * 100;
                        return (
                          <div key={bar.label} className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span className="text-[var(--color-text)]">{bar.label}</span>
                              <span className="font-mono font-semibold text-[var(--color-navy)]">
                                {bar.value > 0 ? `+${bar.value.toFixed(2)}` : bar.value.toFixed(2)}
                              </span>
                            </div>
                            <div className="h-2 w-full rounded-full bg-white border border-[var(--color-border)]">
                              <div
                                style={{ width: `${widthPct}%` }}
                                className={`h-full rounded-full ${
                                  bar.value < 0
                                    ? "bg-[var(--color-navy)]"
                                    : "bg-[var(--color-ieee-blue)]"
                                }`}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-5 lg:col-span-6">
                    <h4 className="font-display text-sm font-bold text-[var(--color-navy)] mb-3">
                      Key Empirical Contributions (Section VI)
                    </h4>
                    <ul className="space-y-2.5 text-xs leading-relaxed text-[var(--color-text-muted)]">
                      {CONCLUSIONS.contributions.map((c) => (
                        <li key={c.title} className="rounded-lg bg-white p-3 border border-[var(--color-border)]">
                          <strong className="text-[var(--color-navy)]">{c.title}: </strong>
                          {c.detail}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 text-[11px] text-[var(--color-text-muted)]">
                      {GAIN_CORRELATIONS[0].feature} ({GAIN_CORRELATIONS[0].correlationWithGain}), εr (
                      {GAIN_CORRELATIONS[1].correlationWithGain}), tan δ (
                      {GAIN_CORRELATIONS[2].correlationWithGain}) confirm weak linear gain links.
                    </div>
                  </div>
                </div>

                {/* Manuscript Figs 3–6 */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {ALL_MANUSCRIPT_FIGURES.slice(2).map((fig) => (
                    <figure
                      key={fig.src}
                      className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4"
                    >
                      <div className="relative flex items-center justify-center rounded-lg bg-white p-2 border border-[var(--color-border)]">
                        <img
                          src={fig.src}
                          alt={fig.title}
                          loading="lazy"
                          className="h-52 w-full object-contain"
                        />
                        <button
                          type="button"
                          onClick={() => setZoomFig(fig)}
                          className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md border border-[var(--color-border)] bg-white px-2 py-1 text-[11px] font-semibold text-[var(--color-navy)] shadow-sm hover:border-[var(--color-ieee-blue)] cursor-pointer"
                        >
                          <Expand className="h-3 w-3" />
                          <span>Zoom</span>
                        </button>
                      </div>
                      <figcaption className="mt-2.5 text-xs font-semibold text-[var(--color-navy)]">
                        {fig.title}
                      </figcaption>
                      <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">{fig.note}</p>
                    </figure>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Single Concise Conference Presentation Introduction (NO 9-slide duplication here) */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.42 }}
        className="mt-8 flex flex-col gap-5 rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-navy)] p-6 text-white shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8"
      >
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
            <Presentation className="h-4 w-4" />
            <span>Official Conference Presentation Deck · 9 Slides</span>
          </div>
          <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-white">
            IEEE SILCON 2026 Presentation Viewer (Paper ID: 28)
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-white/80">
            Open the dedicated full-screen presentation system containing all nine original
            conference slides (Title, Motivation, Literature Survey, Methodology, Results &amp;
            Discussions, Conclusions, References, and Thank You) with keyboard navigation and
            presenter controls.
          </p>
        </div>

        <div className="flex flex-wrap shrink-0 items-center gap-3">
          <Link
            to="/presentation"
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-ieee-blue)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#174AD6]"
          >
            <Presentation className="h-4 w-4" />
            <span>View Presentation</span>
          </Link>

          <a
            href={PAPER_META.slidesPdfPath}
            download
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-white/20"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Slides PDF</span>
          </a>
        </div>
      </motion.div>

      {/* Lightbox for Figure Inspection */}
      {zoomFig && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomFig.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-navy)]/80 p-4 backdrop-blur-sm"
          onClick={() => setZoomFig(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-5xl overflow-auto rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomFig(null)}
              aria-label="Close figure zoom"
              className="absolute right-4 top-4 rounded-lg border border-[var(--color-border)] p-1.5 text-[var(--color-navy)] hover:bg-[var(--color-bg)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={zoomFig.src}
              alt={zoomFig.title}
              className="mx-auto max-h-[75vh] w-auto object-contain"
            />
            <div className="mt-4 text-center">
              <div className="font-display text-sm font-bold text-[var(--color-navy)]">
                {zoomFig.title}
              </div>
              <p className="mt-1 text-xs text-[var(--color-text-muted)]">{zoomFig.note}</p>
            </div>
          </div>
        </div>
      )}
    </SectionWrapper>
  );
}
