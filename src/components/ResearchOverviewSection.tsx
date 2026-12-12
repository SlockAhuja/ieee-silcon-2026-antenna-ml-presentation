import { useState } from "react";
import { motion } from "motion/react";
import {
  Activity,
  BookOpen,
  Cpu,
  Download,
  FileText,
  Radio,
  Satellite,
  Target,
  Wifi,
} from "lucide-react";
import { PAPER_META, RESEARCH_OVERVIEW } from "../data/paperData";
import { SectionWrapper } from "./ui/SectionWrapper";
import { BorderBeamCard } from "./ui/MagicPrimitives";

const IOT_ICONS = [Wifi, Radio, Activity, Satellite];

export function ResearchOverviewSection() {
  const [showFullAbstract, setShowFullAbstract] = useState(false);

  return (
    <SectionWrapper
      id="overview"
      sectionNumber="01"
      eyebrow="Research Overview"
      title="Background, Motivation & Proposed 915 MHz Framework"
      subtitle="Grounded directly in the accepted IEEE SILCON 2026 manuscript, addressing the computational bottleneck of iterative full-wave HFSS antenna design."
    >
      {/* Top abstract & quick manuscript specs */}
      <BorderBeamCard accent="navy" className="mb-8 p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-ieee-blue)]">
              <FileText className="h-4 w-4" />
              <span>Manuscript Abstract</span>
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
              onClick={() => setShowFullAbstract((prev) => !prev)}
              className="mt-3 text-xs font-semibold text-[var(--color-ieee-blue)] hover:underline cursor-pointer"
            >
              {showFullAbstract ? "Show concise abstract" : "Read full manuscript abstract"}
            </button>
          </div>

          <div className="flex shrink-0 flex-col gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4 lg:w-72">
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              Study Parameters
            </div>
            <dl className="space-y-2 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-[var(--color-text-muted)]">Operating Band</dt>
                <dd className="font-semibold text-[var(--color-navy)]">915 MHz</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[var(--color-text-muted)]">EM Solver</dt>
                <dd className="font-semibold text-[var(--color-navy)]">Ansys HFSS</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[var(--color-text-muted)]">Dataset Size</dt>
                <dd className="font-semibold text-[var(--color-navy)]">~10,000 samples</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[var(--color-text-muted)]">Validation Split</dt>
                <dd className="font-semibold text-[var(--color-navy)]">80:20 Train/Test</dd>
              </div>
            </dl>
            <a
              href={PAPER_META.slidesPdfPath}
              download
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--color-border-strong)] bg-white px-3 py-2 text-xs font-semibold text-[var(--color-navy)] transition-colors hover:border-[var(--color-ieee-blue)] hover:text-[var(--color-ieee-blue)]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download Slide Deck (PDF)</span>
            </a>
          </div>
        </div>
      </BorderBeamCard>

      {/* 12-col Grid: Background, Motivation, Problem Statement, Framework */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
        <BorderBeamCard accent="blue" delay={0.05} className="p-6 lg:col-span-6">
          <div className="mb-3 flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-ieee-blue-soft)] text-[var(--color-ieee-blue)]">
              <BookOpen className="h-4 w-4" />
            </span>
            <h3 className="font-display text-lg font-bold text-[var(--color-navy)]">
              Research Background & Motivation
            </h3>
          </div>
          <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
            {RESEARCH_OVERVIEW.background}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)]">
            {RESEARCH_OVERVIEW.motivation}
          </p>
        </BorderBeamCard>

        <BorderBeamCard accent="purple" delay={0.1} className="p-6 lg:col-span-6">
          <div className="mb-3 flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-purple-soft)] text-[var(--color-purple)]">
              <Target className="h-4 w-4" />
            </span>
            <h3 className="font-display text-lg font-bold text-[var(--color-navy)]">
              Problem Statement & Proposed Framework
            </h3>
          </div>
          <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
            {RESEARCH_OVERVIEW.problemStatement}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)]">
            {RESEARCH_OVERVIEW.proposedFramework}
          </p>
        </BorderBeamCard>

        {/* Research Objectives (7 columns) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="rounded-2xl border border-[var(--color-border)] bg-white p-6 lg:col-span-7"
        >
          <div className="mb-4 flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-navy)] text-white">
              <Cpu className="h-4 w-4" />
            </span>
            <h3 className="font-display text-lg font-bold text-[var(--color-navy)]">
              Research Objectives
            </h3>
          </div>
          <ul className="space-y-3">
            {RESEARCH_OVERVIEW.objectives.map((obj, idx) => (
              <li key={obj} className="flex items-start gap-3 text-sm text-[var(--color-text)]">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-ieee-blue-soft)] text-[11px] font-bold text-[var(--color-ieee-blue)]">
                  {idx + 1}
                </span>
                <span className="leading-relaxed text-[var(--color-text-muted)]">{obj}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* IoT Application Relevance (5 columns) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.18 }}
          className="rounded-2xl border border-[var(--color-border)] bg-white p-6 lg:col-span-5"
        >
          <h3 className="font-display text-lg font-bold text-[var(--color-navy)] mb-4">
            IoT & Wireless Application Relevance (915 MHz)
          </h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {RESEARCH_OVERVIEW.iotApplications.map((app, idx) => {
              const Icon = IOT_ICONS[idx % IOT_ICONS.length];
              return (
                <div
                  key={app.title}
                  className="flex items-start gap-3 rounded-xl border border-[var(--color-border)]/80 bg-[var(--color-bg)] p-3.5"
                >
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-ieee-blue)]" />
                  <div>
                    <div className="text-xs font-bold text-[var(--color-navy)]">{app.title}</div>
                    <p className="mt-0.5 text-xs leading-relaxed text-[var(--color-text-muted)]">
                      {app.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

