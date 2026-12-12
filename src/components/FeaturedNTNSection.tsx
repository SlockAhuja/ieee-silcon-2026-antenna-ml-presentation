import { motion } from "motion/react";
import { ArrowUpRight, Code2, Globe, Milestone, Orbit } from "lucide-react";
import { FEATURED_NTN_PAPER } from "../data/portfolioData";
import { SectionWrapper } from "./ui/SectionWrapper";

export function FeaturedNTNSection() {
  return (
    <SectionWrapper
      id="featured-6g-ntn"
      sectionNumber="02"
      eyebrow={FEATURED_NTN_PAPER.sectionEyebrow}
      title={FEATURED_NTN_PAPER.title}
      subtitle="Our first 6G Non-Terrestrial Network (NTN) research paper — an important milestone toward intelligent space-air-ground wireless resource coordination."
      className="bg-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45 }}
        className="overflow-hidden rounded-2xl border border-[var(--color-border-strong)] bg-white shadow-[0_18px_45px_-24px_rgba(11,31,58,0.28)]"
      >
        {/* Top dark-navy academic header band */}
        <div className="bg-[var(--color-navy)] px-6 py-6 text-white sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#93C5FD]">
              <Milestone className="h-3.5 w-3.5" />
              <span>{FEATURED_NTN_PAPER.milestoneLabel}</span>
            </span>
            <span className="text-xs font-medium text-white/80">
              {FEATURED_NTN_PAPER.conference}
            </span>
          </div>

          <h3 className="mt-4 font-display text-xl sm:text-2xl font-bold leading-snug text-white">
            {FEATURED_NTN_PAPER.title}
          </h3>
          <p className="mt-2 text-sm text-[#BFDBFE]">
            <span className="font-semibold text-white">Authors:</span> {FEATURED_NTN_PAPER.authors}
          </p>
        </div>

        {/* Body: 12-column grid with Explanation + 6G/NTN Architecture Illustration */}
        <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="font-academic text-base sm:text-lg leading-relaxed text-[var(--color-text)]">
              {FEATURED_NTN_PAPER.summary}
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {FEATURED_NTN_PAPER.pillars.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className={`rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4 ${
                    idx === FEATURED_NTN_PAPER.pillars.length - 1 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--color-ieee-blue)]">
                    {pillar.title}
                  </div>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Prominent Project & Repository Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={FEATURED_NTN_PAPER.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-ieee-blue)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#174AD6]"
              >
                <Globe className="h-4 w-4" />
                <span>Explore Research Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={FEATURED_NTN_PAPER.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border-strong)] bg-white px-5 py-3 text-sm font-semibold text-[var(--color-navy)] transition-colors hover:border-[var(--color-ieee-blue)] hover:bg-[var(--color-ieee-blue-soft)]/50"
              >
                <Code2 className="h-4 w-4" />
                <span>View GitHub Repository</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right 5 Columns: Subtle 6G/NTN Multi-Layer Network Illustration */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-navy)]">
                  <Orbit className="h-4 w-4 text-[var(--color-ieee-blue)]" />
                  <span>Integrated NTN–6G Architecture</span>
                </span>
                <span className="rounded bg-white px-2 py-0.5 text-[11px] font-medium text-[var(--color-text-muted)] border border-[var(--color-border)]">
                  AI Control Plane
                </span>
              </div>

              <svg
                viewBox="0 0 380 290"
                className="w-full"
                role="img"
                aria-label="Conceptual 6G Non-Terrestrial Network diagram connecting satellite, aerial UAV/HAP, and terrestrial layers through AI resource management"
              >
                {/* Sky / Space Orbit Arc */}
                <path
                  d="M 28 74 Q 190 18 352 74"
                  fill="none"
                  stroke="#CBD5E1"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                />
                {/* Satellite Nodes */}
                <g transform="translate(88, 38)">
                  <rect x="-14" y="-8" width="28" height="16" rx="4" fill="#0B1F3A" />
                  <rect x="-32" y="-5" width="15" height="10" rx="2" fill="#1E5BFF" />
                  <rect x="17" y="-5" width="15" height="10" rx="2" fill="#1E5BFF" />
                  <text x="0" y="22" textAnchor="middle" fill="#0B1F3A" fontSize="10" fontWeight="600">
                    Satellite Segment
                  </text>
                </g>
                <g transform="translate(292, 38)">
                  <rect x="-14" y="-8" width="28" height="16" rx="4" fill="#0B1F3A" />
                  <rect x="-32" y="-5" width="15" height="10" rx="2" fill="#1E5BFF" />
                  <rect x="17" y="-5" width="15" height="10" rx="2" fill="#1E5BFF" />
                  <text x="0" y="22" textAnchor="middle" fill="#0B1F3A" fontSize="10" fontWeight="600">
                    NTN Constellation
                  </text>
                </g>

                {/* Aerial Layer (HAP / UAV) */}
                <rect
                  x="130"
                  y="112"
                  width="120"
                  height="42"
                  rx="10"
                  fill="#EEF4FF"
                  stroke="#1E5BFF"
                  strokeWidth="1.5"
                />
                <text x="190" y="131" textAnchor="middle" fill="#0B1F3A" fontSize="11" fontWeight="700">
                  AI Resource Controller
                </text>
                <text x="190" y="145" textAnchor="middle" fill="#1E5BFF" fontSize="9.5" fontWeight="600">
                  ML / RL Allocation Policy
                </text>

                {/* UAV / HAP side nodes */}
                <circle cx="58" cy="133" r="18" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
                <text x="58" y="136" textAnchor="middle" fill="#0B1F3A" fontSize="9.5" fontWeight="700">
                  UAV
                </text>
                <circle cx="322" cy="133" r="18" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
                <text x="322" y="136" textAnchor="middle" fill="#0B1F3A" fontSize="9.5" fontWeight="700">
                  HAP
                </text>

                {/* Connecting links */}
                <line x1="92" y1="54" x2="152" y2="112" stroke="#1E5BFF" strokeWidth="1.5" strokeDasharray="4 3" />
                <line x1="288" y1="54" x2="228" y2="112" stroke="#1E5BFF" strokeWidth="1.5" strokeDasharray="4 3" />
                <line x1="76" y1="133" x2="130" y2="133" stroke="#64748B" strokeWidth="1.4" />
                <line x1="250" y1="133" x2="304" y2="133" stroke="#64748B" strokeWidth="1.4" />
                <line x1="190" y1="154" x2="190" y2="210" stroke="#1E5BFF" strokeWidth="1.8" />
                <line x1="155" y1="154" x2="88" y2="210" stroke="#94A3B8" strokeWidth="1.4" />
                <line x1="225" y1="154" x2="292" y2="210" stroke="#94A3B8" strokeWidth="1.4" />

                {/* Terrestrial Network Base */}
                <rect
                  x="30"
                  y="212"
                  width="320"
                  height="52"
                  rx="12"
                  fill="#0B1F3A"
                />
                <text x="190" y="234" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">
                  Terrestrial Network &amp; Dynamic 6G Users
                </text>
                <text x="190" y="251" textAnchor="middle" fill="#93C5FD" fontSize="9.5">
                  Urban · Remote · Maritime · Aeronautical · Disaster Coverage
                </text>
              </svg>
            </div>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
