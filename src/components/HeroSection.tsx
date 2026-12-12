import { motion } from "motion/react";
import { ArrowDownRight, Award, Cpu, Database, Layers, Radio } from "lucide-react";
import { AUTHORS, PAPER_META } from "../data/paperData";
import { AnimatedHeadline, ShimmerActionButton } from "./ui/MagicPrimitives";

export function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--color-border)] bg-white pt-10 pb-14 sm:pt-14 sm:pb-18 lg:pt-16 lg:pb-20"
    >
      <div aria-hidden="true" className="ieee-grid-bg pointer-events-none absolute inset-0 opacity-70" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Subtle Academic Identity Strip */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-[var(--color-navy)] px-2.5 py-1 text-xs font-semibold text-white">
              <Award className="h-3.5 w-3.5 text-[#93C5FD]" />
              {PAPER_META.conferenceShort}
            </span>
            <span className="text-xs sm:text-sm font-medium text-[var(--color-navy)]">
              {PAPER_META.conferenceFull}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full border border-[var(--color-ieee-blue)]/25 bg-[var(--color-ieee-blue-soft)] px-3 py-1 text-[var(--color-ieee-blue)]">
              Paper ID: {PAPER_META.paperId}
            </span>
            <span className="hidden sm:inline-flex rounded-full border border-[var(--color-border-strong)] bg-white px-3 py-1 text-[var(--color-navy)]">
              IEEE ACROSET 2026 · 6G NTN
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left 7 Columns: Research Identity & Headline */}
          <div className="lg:col-span-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-ieee-blue)]">
              Academic Research Portfolio · Wireless, IoT &amp; 6G Systems
            </p>

            <AnimatedHeadline
              text={PAPER_META.title}
              className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.14] tracking-tight text-[var(--color-navy)]"
            />

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="font-academic mt-5 text-base sm:text-lg leading-relaxed text-[var(--color-text-muted)]"
            >
              Presenting our accepted <strong className="text-[var(--color-navy)]">IEEE SILCON 2026</strong> study on
              Random Forest predictive modeling of a{" "}
              <strong className="text-[var(--color-navy)]">915 MHz microstrip patch antenna</strong> (~10,000 HFSS
              simulations), alongside our first{" "}
              <strong className="text-[var(--color-navy)]">6G Non-Terrestrial Network</strong> resource management
              research milestone.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.28 }}
              className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--color-text-muted)]"
            >
              <span className="font-semibold text-[var(--color-navy)]">SILCON 2026 Authors:</span>
              {AUTHORS.map((a, idx) => (
                <span key={a.email}>
                  {a.name}
                  {idx < AUTHORS.length - 1 ? " ·" : ""}
                </span>
              ))}
            </motion.div>

            {/* Primary Navigation CTAs (no duplicate presentation button) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.34 }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <ShimmerActionButton variant="primary" onClick={() => scrollTo("about")}>
                <span>Explore Research</span>
                <ArrowDownRight className="h-4 w-4" />
              </ShimmerActionButton>

              <ShimmerActionButton variant="secondary" onClick={() => scrollTo("featured-6g-ntn")}>
                <span>Featured 6G NTN Paper</span>
              </ShimmerActionButton>
            </motion.div>
          </div>

          {/* Right 5 Columns: Crisp Engineering Schematic Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-navy)] p-6 text-white shadow-[0_20px_44px_-22px_rgba(11,31,58,0.45)]">
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                <div className="flex items-center gap-2">
                  <Radio className="h-4 w-4 text-[#93C5FD]" />
                  <span className="text-xs font-semibold tracking-wider uppercase text-white/90">
                    915 MHz MPA · HFSS Surrogate
                  </span>
                </div>
                <span className="rounded bg-white/10 px-2 py-0.5 text-[11px] font-medium text-[#BFDBFE]">
                  Paper ID: 28
                </span>
              </div>

              <div className="my-5 flex items-center justify-center rounded-xl border border-white/10 bg-[#071529] p-4">
                <svg
                  viewBox="0 0 360 185"
                  className="w-full max-w-[320px]"
                  role="img"
                  aria-label="Schematic of 915 MHz Microstrip Patch Antenna"
                >
                  <polygon
                    points="55,118 180,66 305,118 180,170"
                    fill="#183661"
                    stroke="#3B6BB8"
                    strokeWidth="1.5"
                  />
                  <polygon
                    points="55,118 180,170 180,182 55,130"
                    fill="#102849"
                    stroke="#3B6BB8"
                    strokeWidth="1.2"
                  />
                  <polygon
                    points="305,118 180,170 180,182 305,130"
                    fill="#0D213D"
                    stroke="#3B6BB8"
                    strokeWidth="1.2"
                  />
                  <polygon
                    points="118,110 180,84 242,110 180,136"
                    fill="#F5B942"
                    stroke="#FFD980"
                    strokeWidth="1.5"
                  />
                  <polygon points="210,124 264,146 256,151 202,129" fill="#F5B942" />
                  <path
                    d="M142,58 Q180,33 218,58"
                    fill="none"
                    stroke="#60A5FA"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M122,40 Q180,10 238,40"
                    fill="none"
                    stroke="#93C5FD"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    strokeLinecap="round"
                  />
                  <text x="180" y="20" textAnchor="middle" fill="#BFDBFE" fontSize="11" fontWeight="600">
                    915 MHz Radiation
                  </text>
                  <text x="108" y="86" textAnchor="end" fill="#E2E8F0" fontSize="10">
                    Patch (W, L)
                  </text>
                  <text x="46" y="148" textAnchor="start" fill="#94A3B8" fontSize="10">
                    Substrate (εr, h, tan δ)
                  </text>
                </svg>
              </div>

              <div className="grid grid-cols-3 gap-2.5 text-left">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <div className="flex items-center gap-1.5 text-[11px] text-white/70">
                    <Database className="h-3.5 w-3.5 text-[#93C5FD]" />
                    <span>Dataset</span>
                  </div>
                  <p className="mt-1 font-display text-base font-bold text-white">~10,000</p>
                  <p className="text-[11px] text-white/65">HFSS Samples</p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <div className="flex items-center gap-1.5 text-[11px] text-white/70">
                    <Layers className="h-3.5 w-3.5 text-[#93C5FD]" />
                    <span>Bandwidth</span>
                  </div>
                  <p className="mt-1 font-display text-base font-bold text-[#93C5FD]">R² ≈ 0.996</p>
                  <p className="text-[11px] text-white/65">RF Regressor</p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <div className="flex items-center gap-1.5 text-[11px] text-white/70">
                    <Cpu className="h-3.5 w-3.5 text-[#93C5FD]" />
                    <span>Gain R²</span>
                  </div>
                  <p className="mt-1 font-display text-base font-bold text-white">-0.148</p>
                  <p className="text-[11px] text-white/65">Honest Finding</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
