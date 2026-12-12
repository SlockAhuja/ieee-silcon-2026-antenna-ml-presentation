import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  ChevronRight,
  Cpu,
  Database,
  Expand,
  Gauge,
  SlidersHorizontal,
  Waves,
  X,
} from "lucide-react";
import { WORKFLOW_STAGES } from "../data/paperData";
import { SectionWrapper } from "./ui/SectionWrapper";
import { BorderBeamCard } from "./ui/MagicPrimitives";

const STAGE_ICONS = [
  SlidersHorizontal,
  Waves,
  Database,
  Cpu,
  Gauge,
  ArrowRight,
];

const METHODOLOGY_FIGURES = [
  {
    src: "/figures/fig1.png",
    caption: "Fig. 1. Machine Learning-Based Antenna Optimization Pipeline (from accepted manuscript).",
    alt: "Manuscript Figure 1 showing the Machine Learning-Based Antenna Optimization Pipeline",
  },
  {
    src: "/figures/fig2.png",
    caption: "Fig. 2. Machine Learning-Based Antenna Performance Prediction Cycle (from accepted manuscript).",
    alt: "Manuscript Figure 2 showing the Machine Learning-Based Antenna Performance Prediction Cycle",
  },
];

export function MethodologySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomFig, setZoomFig] = useState<(typeof METHODOLOGY_FIGURES)[number] | null>(null);

  const activeStage = WORKFLOW_STAGES[activeIndex];

  return (
    <SectionWrapper
      id="methodology"
      sectionNumber="03"
      eyebrow="Methodology"
      title="Six-Stage HFSS-to-Random-Forest Workflow"
      subtitle="Exact technical pipeline from Sections III & IV of the manuscript: from 915 MHz microstrip patch parameters and HFSS full-wave simulation to preprocessing, Random Forest training, and performance evaluation."
    >
      {/* Interactive 6-stage horizontal workflow */}
      <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 sm:p-7 shadow-[0_10px_30px_-16px_rgba(11,31,58,0.16)]">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
            Select any stage to inspect manuscript details
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev - 1 + WORKFLOW_STAGES.length) % WORKFLOW_STAGES.length)
              }
              className="rounded-lg border border-[var(--color-border)] px-3 py-1.5 text-xs font-semibold text-[var(--color-navy)] hover:bg-[var(--color-bg)] cursor-pointer"
            >
              Prev Stage
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % WORKFLOW_STAGES.length)}
              className="rounded-lg bg-[var(--color-ieee-blue)] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#174AD6] cursor-pointer"
            >
              Next Stage
            </button>
          </div>
        </div>

        {/* Connected 6-stage flow nodes */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {WORKFLOW_STAGES.map((stage, idx) => {
            const Icon = STAGE_ICONS[idx % STAGE_ICONS.length];
            const isActive = idx === activeIndex;
            const isCompleted = idx < activeIndex;

            return (
              <div key={stage.id} className="relative flex items-stretch">
                <motion.button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.16 }}
                  aria-pressed={isActive}
                  className={`flex w-full flex-col justify-between rounded-xl border p-4 text-left transition-all cursor-pointer ${
                    isActive
                      ? "border-[var(--color-purple)] bg-[var(--color-purple-soft)]/60 shadow-sm ring-1 ring-[var(--color-purple)]/30"
                      : isCompleted
                        ? "border-[var(--color-ieee-blue)]/40 bg-[var(--color-ieee-blue-soft)]/35"
                        : "border-[var(--color-border)] bg-[var(--color-bg)]/60 hover:border-[var(--color-ieee-blue)]/45 hover:bg-white"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-bold tracking-wider ${
                          isActive
                            ? "text-[var(--color-purple)]"
                            : "text-[var(--color-ieee-blue)]"
                        }`}
                      >
                        STAGE {stage.stepNumber}
                      </span>
                      <Icon
                        className={`h-4 w-4 ${
                          isActive ? "text-[var(--color-purple)]" : "text-[var(--color-navy)]"
                        }`}
                      />
                    </div>
                    <h3 className="mt-2 font-display text-sm font-bold leading-snug text-[var(--color-navy)]">
                      {stage.title}
                    </h3>
                    <p className="mt-1 text-[11px] text-[var(--color-text-muted)]">
                      {stage.subtitle}
                    </p>
                  </div>

                  {/* Subtle progress bar along bottom of active node */}
                  <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-[var(--color-border)]">
                    <motion.div
                      initial={false}
                      animate={{ width: isActive || isCompleted ? "100%" : "0%" }}
                      transition={{ duration: 0.35 }}
                      className={`h-full ${
                        isActive ? "bg-[var(--color-purple)]" : "bg-[var(--color-ieee-blue)]"
                      }`}
                    />
                  </div>
                </motion.button>

                {idx < WORKFLOW_STAGES.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex items-center justify-center px-0.5 text-[var(--color-ieee-blue)]/60"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Active stage detail panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24 }}
            className="mt-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-5 sm:p-6"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--color-purple)]">
                  <span>Stage {activeStage.stepNumber}</span>
                  <span>·</span>
                  <span>{activeStage.subtitle}</span>
                </div>
                <h4 className="mt-1 font-display text-lg font-bold text-[var(--color-navy)]">
                  {activeStage.title}
                </h4>
                <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {activeStage.detail}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {activeStage.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-[var(--color-border-strong)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--color-navy)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Mathematical Formulation + Dataset Specs (12-column row) */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <BorderBeamCard accent="blue" className="p-6 lg:col-span-6">
          <h3 className="font-display text-lg font-bold text-[var(--color-navy)] mb-3">
            Input & Output Feature Space (915 MHz MPA)
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-xs">
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4">
              <div className="font-semibold uppercase tracking-wider text-[var(--color-ieee-blue)] mb-2">
                Input Parameters
              </div>
              <ul className="space-y-1.5 text-[var(--color-text-muted)]">
                <li>• Substrate Type (e.g., PTFE; Label Encoded)</li>
                <li>• Dielectric Constant (εr)</li>
                <li>• Loss Tangent (tan δ)</li>
                <li>• Substrate Height (mm)</li>
                <li>• Patch Width & Patch Length (mm)</li>
                <li>• Ground Width & Ground Length (mm)</li>
              </ul>
            </div>
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4">
              <div className="font-semibold uppercase tracking-wider text-[var(--color-purple)] mb-2">
                Predicted Targets
              </div>
              <ul className="space-y-2 text-[var(--color-text-muted)]">
                <li>
                  <strong className="text-[var(--color-navy)]">Gain (dB):</strong> Continuous
                  directional radiation metric (Regression)
                </li>
                <li>
                  <strong className="text-[var(--color-navy)]">Bandwidth (Hz):</strong> Operating
                  frequency span (Regression)
                </li>
                <li>
                  <strong className="text-[var(--color-navy)]">Radiation Pattern:</strong>{" "}
                  Predefined categorical pattern class (Classification)
                </li>
              </ul>
            </div>
          </div>
        </BorderBeamCard>

        <BorderBeamCard accent="purple" className="p-6 lg:col-span-6">
          <h3 className="font-display text-lg font-bold text-[var(--color-navy)] mb-3">
            Random Forest Formulation & Evaluation Equations
          </h3>
          <div className="space-y-3 text-xs text-[var(--color-text-muted)]">
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-3.5">
              <div className="font-semibold text-[var(--color-navy)]">
                1. Random Forest Regressor (100–200 Decision Trees)
              </div>
              <p className="mt-1 font-mono text-[12px] text-[var(--color-navy)]">
                ŷ = (1 / N) · Σᵢ₌₁ᴺ Tᵢ(x) &nbsp;&nbsp;|&nbsp;&nbsp; R² = 1 − Σ(yᵢ − ŷᵢ)² / Σ(yᵢ − ȳ)²
              </p>
            </div>
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-3.5">
              <div className="font-semibold text-[var(--color-navy)]">
                2. Random Forest Classifier (Majority Voting)
              </div>
              <p className="mt-1 font-mono text-[12px] text-[var(--color-navy)]">
                ŷ = mode(T₁(x), T₂(x), …, Tₙ(x)) &nbsp;&nbsp;|&nbsp;&nbsp; Acc = Correct / Total
              </p>
            </div>
          </div>
        </BorderBeamCard>
      </div>

      {/* Manuscript Figures 1 & 2 */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {METHODOLOGY_FIGURES.map((fig) => (
          <figure
            key={fig.src}
            className="group overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white p-4 shadow-sm"
          >
            <div className="relative flex items-center justify-center overflow-hidden rounded-xl bg-[var(--color-bg)] p-3">
              <img
                src={fig.src}
                alt={fig.alt}
                loading="lazy"
                className="max-h-72 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <button
                type="button"
                onClick={() => setZoomFig(fig)}
                aria-label={`Inspect ${fig.caption}`}
                className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-white/95 px-2.5 py-1.5 text-[11px] font-semibold text-[var(--color-navy)] shadow-sm hover:border-[var(--color-ieee-blue)] cursor-pointer"
              >
                <Expand className="h-3.5 w-3.5" />
                <span>Inspect</span>
              </button>
            </div>
            <figcaption className="mt-3 text-xs font-medium text-[var(--color-text-muted)]">
              {fig.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Lightbox for Figure Inspection */}
      {zoomFig && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomFig.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-navy)]/80 p-4 backdrop-blur-sm"
          onClick={() => setZoomFig(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-4xl overflow-auto rounded-2xl bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomFig(null)}
              aria-label="Close figure preview"
              className="absolute right-4 top-4 rounded-lg border border-[var(--color-border)] p-1.5 text-[var(--color-navy)] hover:bg-[var(--color-bg)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={zoomFig.src}
              alt={zoomFig.alt}
              className="mx-auto max-h-[75vh] w-auto object-contain"
            />
            <p className="mt-3 text-center text-xs font-medium text-[var(--color-text-muted)]">
              {zoomFig.caption}
            </p>
          </div>
        </div>
      )}
    </SectionWrapper>
  );
}

