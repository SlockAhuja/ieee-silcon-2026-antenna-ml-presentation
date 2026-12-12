import { ArrowUp, ArrowUpRight, Code2, Globe, Mail } from "lucide-react";
import { PAPER_META } from "../data/paperData";
import { PORTFOLIO_LINKS, RESEARCHER_PROFILES } from "../data/portfolioData";

export function ContactSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="border-t border-[var(--color-border)] bg-[var(--color-navy)] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left 5 columns: Academic Portfolio Identity */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center rounded-md bg-white/10 px-3 py-1 text-xs font-semibold text-[#93C5FD]">
              {PAPER_META.conferenceShort} · Paper ID: {PAPER_META.paperId}
            </span>
            <h2 className="mt-4 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Contact &amp; Academic Links
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              For research inquiries, dataset questions, or collaboration across antennas, IoT
              systems, and AI-enabled 6G Non-Terrestrial Networks, please contact the authors
              directly or explore our open repositories.
            </p>

            <button
              type="button"
              onClick={scrollToTop}
              className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20 cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Back to Top</span>
            </button>
          </div>

          {/* Middle 4 columns: Direct Researcher Contacts */}
          <div className="lg:col-span-4 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
              Researcher Contacts
            </div>
            {RESEARCHER_PROFILES.map((person) => (
              <div
                key={person.id}
                className="rounded-xl border border-white/10 bg-white/5 p-4"
              >
                <div className="font-display text-sm font-bold text-white">{person.name}</div>
                <div className="mt-0.5 text-xs text-white/70">{person.affiliation}</div>
                <a
                  href={`mailto:${person.email}`}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#93C5FD] hover:underline"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{person.email}</span>
                </a>
              </div>
            ))}
          </div>

          {/* Right 3 columns: Academic & Code Repositories */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
              Research &amp; Code Links
            </div>

            <a
              href={PORTFOLIO_LINKS.silconGithubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-white/10"
            >
              <span className="flex items-center gap-2">
                <Code2 className="h-4 w-4 text-[#93C5FD]" />
                <span>SILCON 2026 Repo</span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-white/60" />
            </a>

            <a
              href={PORTFOLIO_LINKS.ntnProjectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-white/10"
            >
              <span className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-[#93C5FD]" />
                <span>6G NTN Project</span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-white/60" />
            </a>

            <a
              href={PORTFOLIO_LINKS.ntnGithubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-white/10"
            >
              <span className="flex items-center gap-2">
                <Code2 className="h-4 w-4 text-[#93C5FD]" />
                <span>6G NTN GitHub</span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-white/60" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/60">
          <span>
            IEEE SILCON 2026 — Paper ID {PAPER_META.paperId} · {PAPER_META.title}
          </span>
          <span>Slock Ahuja · Prof. (Dr.) Praveen Kumar Sharma</span>
        </div>
      </div>
    </footer>
  );
}
