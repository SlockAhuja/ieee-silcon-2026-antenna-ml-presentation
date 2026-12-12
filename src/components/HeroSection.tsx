import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowDownRight,
  Award,
  Cpu,
  Database,
  Layers,
  Mail,
  Presentation,
  Radio,
} from "lucide-react";
import { AUTHORS, PAPER_META } from "../data/paperData";
import {
  AnimatedHeadline,
  EngineeringGridBackdrop,
  ShimmerActionButton,
} from "./ui/MagicPrimitives";

export function HeroSection() {
  const scrollToResearch = () => {
    document.getElementById("overview")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--color-border)] bg-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <EngineeringGridBackdrop />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top conference identity bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)]/85 px-4 py-2.5 backdrop-blur-sm"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-[var(--color-navy)] px-2.5 py-1 text-xs font-semibold text-white">
              <Award className="h-3.5 w-3.5 text-[#7CA7FF]" />
              {PAPER_META.conferenceShort}
            </span>
            <span className="text-xs sm:text-sm font-medium text-[var(--color-navy)]">
              {PAPER_META.conferenceFull}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className="rounded-full border border-[var(--color-purple)]/25 bg-[var(--color-purple-soft)] px-3 py-1 text-[var(--color-purple)]">
              Paper ID: {PAPER_META.paperId}
            </span>
            <span className="hidden sm:inline-flex rounded-full border border-[var(--color-ieee-blue)]/25 bg-[var(--color-ieee-blue-soft)] px-3 py-1 text-[var(--color-ieee-blue)]">
              915 MHz · IoT Antennas
            </span>
          </div>
        </motion.div>

        {/* 12-column editorial layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left 7 columns: Paper title, metadata, CTAs */}
          <div className="lg:col-span-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-ieee-blue)]">
              Accepted Research Paper · Electromagnetic Surrogate Modeling
            </p>

            <AnimatedHeadline
              text={PAPER_META.title}
              className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold leading-[1.12] tracking-tight text-[var(--color-navy)]"
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25 }}
              className="font-academic mt-5 text-base sm:text-lg leading-relaxed text-[var(--color-text-muted)]"
            >
              A supervised Random Forest regression and classification framework trained on{" "}
              <span className="font-semibold text-[var(--color-navy)]">
                ~10,000 full-wave Ansys HFSS simulations
              </span>{" "}
              to predict bandwidth, gain, and radiation-pattern characteristics of a{" "}
              <span className="font-semibold text-[var(--color-navy)]">
                915 MHz microstrip patch antenna
              </span>{" "}
              without repeated manual EM tuning.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.34 }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <ShimmerActionButton variant="primary" onClick={scrollToResearch}>
                <span>Explore Research</span>
                <ArrowDownRight className="h-4 w-4" />
              </ShimmerActionButton>

              <Link to="/presentation">
                <ShimmerActionButton variant="purple">
                  <Presentation className="h-4 w-4" />
                  <span>View Presentation (9 Slides)</span>
                </ShimmerActionButton>
              </Link>
            </motion.div>

            {/* Index Terms */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.42 }}
              className="mt-7 flex flex-wrap items-center gap-2"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mr-1">
                Index Terms:
              </span>
              {PAPER_META.keywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-2.5 py-1 text-xs font-medium text-[var(--color-text)]"
                >
                  {kw}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right 5 columns: Engineering antenna + ML architecture schematic */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-navy)] p-6 text-white shadow-[0_24px_48px_-20px_rgba(11,31,58,0.42)]">
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                <div className="flex items-center gap-2">
                  <Radio className="h-4 w-4 text-[#7CA7FF]" />
                  <span className="text-xs font-semibold tracking-wider uppercase text-white/90">
                    915 MHz MPA · Surrogate Telemetry
                  </span>
                </div>
                <span className="rounded bg-white/10 px-2 py-0.5 text-[11px] font-medium text-[#C5B3FF]">
                  HFSS → RF
                </span>
              </div>

              {/* Clean schematic SVG of 915 MHz Microstrip Patch Antenna */}
              <div className="my-5 flex items-center justify-center rounded-xl border border-white/10 bg-[#071529]/80 p-4">
                <svg
                  viewBox="0 0 360 190"
                  className="w-full max-w-[330px]"
                  role="img"
                  aria-label="Schematic of 915 MHz Microstrip Patch Antenna with substrate, patch width, patch length, and microstrip feed"
                >
                  {/* Ground / Substrate isometric block */}
                  <polygon
                    points="55,120 180,68 305,120 180,172"
                    fill="#183661"
                    stroke="#3B6BB8"
                    strokeWidth="1.5"
                  />
                  <polygon
                    points="55,120 180,172 180,184 55,132"
                    fill="#102849"
                    stroke="#3B6BB8"
                    strokeWidth="1.2"
                  />
                  <polygon
                    points="305,120 180,172 180,184 305,132"
                    fill="#0D213D"
                    stroke="#3B6BB8"
                    strokeWidth="1.2"
                  />
                  {/* Copper radiating patch */}
                  <motion.polygon
                    initial={{ opacity: 0.85 }}
                    animate={{ opacity: [0.85, 1, 0.85] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    points="118,112 180,86 242,112 180,138"
                    fill="#F5B942"
                    stroke="#FFD980"
                    strokeWidth="1.5"
                  />
                  {/* Microstrip feed line */}
                  <polygon
                    points="210,126 264,148 256,153 202,131"
                    fill="#F5B942"
                  />
                  {/* Radiation wave arcs */}
                  <motion.path
                    d="M142,60 Q180,35 218,60"
                    fill="none"
                    stroke="#1E5BFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    animate={{ opacity: [0.35, 1, 0.35] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <motion.path
                    d="M122,42 Q180,10 238,42"
                    fill="none"
                    stroke="#9F7AEA"
                    strokeWidth="1.6"
                    strokeDasharray="4 4"
                    strokeLinecap="round"
                    animate={{ opacity: [0.25, 0.85, 0.25] }}
                    transition={{ duration: 2.8, delay: 0.4, repeat: Infinity, ease: "easeInOut" }}
                  />
                  {/* Dimension labels */}
                  <text x="180" y="20" textAnchor="middle" fill="#A8C5FF" fontSize="11" fontWeight="600">
                    915 MHz Radiation
                  </text>
                  <text x="108" y="88" textAnchor="end" fill="#E2E8F0" fontSize="10">
                    Patch (W, L)
                  </text>
                  <text x="46" y="150" textAnchor="start" fill="#94A3B8" fontSize="10">
                    Substrate (εr, h, tan δ)
                  </text>
                  <text x="268" y="160" textAnchor="start" fill="#FFD980" fontSize="10">
                    Feed
                  </text>
                </svg>
              </div>

              {/* Key verified manuscript metrics */}
              <div className="grid grid-cols-3 gap-2.5 text-left">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <div className="flex items-center gap-1.5 text-[11px] text-white/70">
                    <Database className="h-3.5 w-3.5 text-[#7CA7FF]" />
                    <span>Dataset</span>
                  </div>
                  <p className="mt-1 font-display text-base font-bold text-white">~10,000</p>
                  <p className="text-[11px] text-white/65">HFSS Samples</p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <div className="flex items-center gap-1.5 text-[11px] text-white/70">
                    <Layers className="h-3.5 w-3.5 text-[#7CA7FF]" />
                    <span>Bandwidth</span>
                  </div>
                  <p className="mt-1 font-display text-base font-bold text-[#7CA7FF]">
                    R² ≈ 0.996
                  </p>
                  <p className="text-[11px] text-white/65">RF Regressor</p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <div className="flex items-center gap-1.5 text-[11px] text-white/70">
                    <Cpu className="h-3.5 w-3.5 text-[#C5B3FF]" />
                    <span>Top Driver</span>
                  </div>
                  <p className="mt-1 font-display text-base font-bold text-white">Height</p>
                  <p className="text-[11px] text-white/65">Substrate (mm)</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Author cards strip (4 authors from accepted manuscript) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.4 }}
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {AUTHORS.map((author, idx) => (
            <div
              key={author.email}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)]/80 p-4 transition-colors hover:border-[var(--color-ieee-blue)]/40 hover:bg-white"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-sm font-bold text-[var(--color-navy)]">
                  {author.name}
                </h3>
                <span className="text-[11px] font-semibold text-[var(--color-text-muted)]">
                  0{idx + 1}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-text-muted)]">
                {author.department}
              </p>
              <p className="mt-1 text-xs font-medium text-[var(--color-text)]">
                {author.institution}
              </p>
              <p className="text-[11px] text-[var(--color-text-muted)]">{author.location}</p>
              <a
                href={`mailto:${author.email}`}
                className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--color-ieee-blue)] hover:underline"
              >
                <Mail className="h-3 w-3" />
                <span className="truncate">{author.email}</span>
              </a>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

