import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowUp, Mail, Presentation } from "lucide-react";
import { AUTHORS, PAPER_META } from "../data/paperData";
import { ShimmerActionButton } from "./ui/MagicPrimitives";

export function ClosingSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-[var(--color-navy)] py-20 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(30,91,255,0.22),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(108,59,206,0.18),transparent_50%)]"
      />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold tracking-wider text-[#C5B3FF]">
            {PAPER_META.conferenceShort} — Paper ID {PAPER_META.paperId}
          </span>

          <h2 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
            THANK YOU
          </h2>

          <p className="mt-3 font-display text-xl sm:text-2xl font-medium text-[#8BB2FF]">
            Questions &amp; Discussions
          </p>

          <p className="font-academic mx-auto mt-4 max-w-2xl text-base text-white/80">
            {PAPER_META.title}
          </p>

          <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/65">
            IEEE SILCON 2026 — Paper ID 28
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link to="/presentation">
              <ShimmerActionButton variant="purple">
                <Presentation className="h-4 w-4" />
                <span>Open Fullscreen Slide Deck</span>
              </ShimmerActionButton>
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20 cursor-pointer"
            >
              <ArrowUp className="h-4 w-4" />
              <span>Back to Top</span>
            </button>
          </div>
        </motion.div>

        {/* Author contact directory */}
        <div className="mt-14 grid grid-cols-1 gap-3 border-t border-white/15 pt-8 text-left sm:grid-cols-2 lg:grid-cols-4">
          {AUTHORS.map((author) => (
            <div key={author.email} className="rounded-xl border border-white/10 bg-white/5 p-3.5">
              <div className="text-xs font-bold text-white">{author.name}</div>
              <div className="mt-0.5 text-[11px] text-white/65 truncate">{author.institution}</div>
              <a
                href={`mailto:${author.email}`}
                className="mt-2 inline-flex items-center gap-1.5 text-[11px] text-[#9DBBFF] hover:underline"
              >
                <Mail className="h-3 w-3" />
                <span className="truncate">{author.email}</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}

