import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, Presentation, Radio, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#featured-6g-ntn", label: "6G NTN" },
  { href: "#silcon-paper", label: "SILCON 2026" },
  { href: "#research-interests", label: "Interests" },
  { href: "#researchers", label: "Researchers" },
  { href: "#publications", label: "Publications" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-[var(--color-ieee-blue)] rounded-lg"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-navy)] text-white shadow-sm transition-colors group-hover:bg-[var(--color-ieee-blue)]">
            <Radio className="h-4.5 w-4.5" />
          </span>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="font-display text-sm font-bold tracking-tight text-[var(--color-navy)]">
                IEEE Research Portfolio
              </span>
              <span className="hidden sm:inline-flex rounded bg-[var(--color-ieee-blue-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--color-ieee-blue)]">
                SILCON 2026 · ID 28
              </span>
            </div>
            <p className="hidden md:block text-[11px] text-[var(--color-text-muted)]">
              Antennas · IoT · AI-Enabled 6G NTN
            </p>
          </div>
        </a>

        {/* Clean desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-navy)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/presentation"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-navy)] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[var(--color-ieee-blue)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-ieee-blue)]"
          >
            <Presentation className="h-3.5 w-3.5" />
            <span>Presentation</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center rounded-lg border border-[var(--color-border)] p-2 text-[var(--color-navy)] lg:hidden hover:bg-[var(--color-surface-muted)]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[var(--color-border)] bg-white px-4 py-3 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-xs font-medium text-[var(--color-text)] hover:bg-[var(--color-surface-muted)]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
