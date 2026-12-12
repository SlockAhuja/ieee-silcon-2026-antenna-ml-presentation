import { motion } from "motion/react";
import { ArrowUpRight, Award, Building2, Mail, MapPin } from "lucide-react";
import { RESEARCHER_PROFILES } from "../data/portfolioData";
import { SectionWrapper } from "./ui/SectionWrapper";

export function ResearcherProfilesSection() {
  return (
    <SectionWrapper
      id="researchers"
      sectionNumber="05"
      eyebrow="Researcher Profiles"
      title="Lead Author & Academic Research Mentor"
      subtitle="Verified academic designations, institutional affiliations, IEEE leadership roles, and research focus areas."
      className="bg-[var(--color-bg)]"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {RESEARCHER_PROFILES.map((person, idx) => (
          <motion.article
            key={person.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.44, delay: idx * 0.08 }}
            className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-sm"
          >
            <div className="grid grid-cols-1 sm:grid-cols-12">
              {/* Consistent Portrait Frame */}
              <div className="sm:col-span-5 bg-[var(--color-surface-muted)]">
                <div className="aspect-[4/5] h-full w-full overflow-hidden">
                  <img
                    src={person.photoPath}
                    alt={`${person.name} — ${person.designation}`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Verified Academic Details */}
              <div className="sm:col-span-7 flex flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-xl font-bold text-[var(--color-navy)]">
                    {person.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[var(--color-ieee-blue)]">
                    {person.designation}
                  </p>

                  <div className="mt-3 space-y-1 text-xs text-[var(--color-text-muted)]">
                    <div className="flex items-start gap-2">
                      <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-navy)]" />
                      <span>{person.affiliation}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-navy)]" />
                      <span>{person.location}</span>
                    </div>
                  </div>

                  <p className="mt-3 rounded-lg bg-[var(--color-bg)] px-3 py-2 text-xs leading-relaxed text-[var(--color-text)] border border-[var(--color-border)]">
                    {person.roleInCollaboration}
                  </p>

                  {/* Roles / Credentials */}
                  <ul className="mt-4 space-y-1.5">
                    {person.credentials.map((cred) => (
                      <li
                        key={cred}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[var(--color-text-muted)]"
                      >
                        <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-ieee-blue)]" />
                        <span>{cred}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Research Interests Pills */}
                  <div className="mt-4">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-1.5">
                      Research Interests
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {person.researchInterests.map((interest) => (
                        <span
                          key={interest}
                          className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-navy)]"
                        >
                          {interest}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Verified Contact & Links */}
                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--color-border)] pt-4">
                  <a
                    href={`mailto:${person.email}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border-strong)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--color-navy)] hover:border-[var(--color-ieee-blue)] hover:text-[var(--color-ieee-blue)]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>{person.email}</span>
                  </a>

                  {person.links.map((lnk) => (
                    <a
                      key={lnk.url}
                      href={lnk.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-[var(--color-ieee-blue-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--color-ieee-blue)] hover:bg-[var(--color-ieee-blue)] hover:text-white transition-colors"
                    >
                      <span>{lnk.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Co-Author Collaboration Acknowledgment */}
      <div className="mt-6 rounded-xl border border-[var(--color-border)] bg-white p-5 text-xs sm:text-sm text-[var(--color-text-muted)]">
        <strong className="text-[var(--color-navy)]">Research Co-Authors: </strong>
        <span>
          IEEE SILCON 2026 Paper ID 28 is co-authored with{" "}
          <strong className="text-[var(--color-text)]">Rashmi Jangid</strong> (B K Birla Institute
          of Engineering and Technology, Pilani) and{" "}
          <strong className="text-[var(--color-text)]">Deepshikha Bhargava</strong> (Kasetsart
          University, Bangkok). Our IEEE ACROSET 2026 6G NTN study is co-authored with{" "}
          <strong className="text-[var(--color-text)]">C. D. Parmar</strong> and{" "}
          <strong className="text-[var(--color-text)]">I. Jaiswal</strong>.
        </span>
      </div>
    </SectionWrapper>
  );
}
