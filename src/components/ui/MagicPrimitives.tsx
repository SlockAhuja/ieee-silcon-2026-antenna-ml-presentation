import type { ReactNode } from "react";
import { motion } from "motion/react";

/**
 * EngineeringGridBackdrop: Subtle academic blueprint grid with calm radial accents.
 */
export function EngineeringGridBackdrop({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div className="ieee-grid-bg absolute inset-0 opacity-75" />
      <motion.div
        initial={{ opacity: 0.45 }}
        animate={{ opacity: [0.45, 0.7, 0.45] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-36 right-[-8%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(30,91,255,0.12)_0%,transparent_70%)]"
      />
      <motion.div
        initial={{ opacity: 0.35 }}
        animate={{ opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-120px] left-[-6%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(108,59,206,0.09)_0%,transparent_70%)]"
      />
    </div>
  );
}

/**
 * AnimatedHeadline: Restrained academic text entrance without bouncy overshoot.
 */
export function AnimatedHeadline({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const words = text.split(" ");
  return (
    <h1 className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.42,
            delay: Math.min(idx * 0.035, 0.42),
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block mr-[0.26em]"
        >
          {word}
        </motion.span>
      ))}
    </h1>
  );
}

/**
 * BorderBeamCard: Elevated white card with a refined subtle top accent and hover elevation.
 */
export function BorderBeamCard({
  children,
  accent = "blue",
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  accent?: "blue" | "purple" | "navy";
  className?: string;
  delay?: number;
}) {
  const topBarClass =
    accent === "purple"
      ? "from-[var(--color-purple)] via-[var(--color-ieee-blue)] to-[var(--color-purple)]"
      : accent === "navy"
        ? "from-[var(--color-navy)] via-[var(--color-ieee-blue)] to-[var(--color-navy)]"
        : "from-[var(--color-ieee-blue)] via-[#4B7BFF] to-[var(--color-purple)]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[0_6px_24px_-12px_rgba(11,31,58,0.14)] transition-all duration-300 hover:border-[var(--color-border-strong)] hover:shadow-[0_14px_34px_-14px_rgba(11,31,58,0.2)] ${className}`}
    >
      <div
        className={`h-[3px] w-full bg-gradient-to-r ${topBarClass} opacity-85 transition-opacity duration-300 group-hover:opacity-100`}
      />
      {children}
    </motion.div>
  );
}

/**
 * ShimmerActionButton: Clean Magic UI-inspired interactive CTA button.
 */
export function ShimmerActionButton({
  children,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "purple";
  className?: string;
  type?: "button" | "submit";
}) {
  const baseStyles =
    variant === "primary"
      ? "bg-[var(--color-navy)] text-white hover:bg-[#112C52] shadow-[0_10px_24px_-10px_rgba(11,31,58,0.55)]"
      : variant === "purple"
        ? "bg-[var(--color-purple)] text-white hover:bg-[#5B2FB8] shadow-[0_10px_24px_-10px_rgba(108,59,206,0.5)]"
        : "border border-[var(--color-border-strong)] bg-white text-[var(--color-navy)] hover:border-[var(--color-ieee-blue)] hover:bg-[var(--color-ieee-blue-soft)]/50";

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ y: -1.5 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.18 }}
      className={`relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-ieee-blue)] cursor-pointer ${baseStyles} ${className}`}
    >
      {children}
    </motion.button>
  );
}

