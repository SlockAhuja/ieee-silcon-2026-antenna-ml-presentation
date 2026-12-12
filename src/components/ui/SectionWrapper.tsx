import type { ReactNode } from "react";
import { motion } from "motion/react";

interface SectionWrapperProps {
  id: string;
  sectionNumber: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

export function SectionWrapper({
  id,
  sectionNumber,
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 py-16 sm:py-20 lg:py-24 border-b border-[var(--color-border)]/70 ${className}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 lg:mb-12"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="inline-flex items-center justify-center rounded-md bg-[var(--color-navy)] px-2.5 py-1 text-xs font-semibold tracking-wider text-white">
              {sectionNumber}
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-ieee-blue)]">
              {eyebrow}
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-[var(--color-border)] to-transparent" />
          </div>

          <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-bold tracking-tight text-[var(--color-navy)]">
            {title}
          </h2>

          {subtitle && (
            <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
              {subtitle}
            </p>
          )}
        </motion.div>

        {children}
      </div>
    </section>
  );
}

