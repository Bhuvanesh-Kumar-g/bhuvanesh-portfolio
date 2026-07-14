import type { PropsWithChildren } from "react";
import { motion } from "framer-motion";

export function Eyebrow({ children }: PropsWithChildren) {
  return (
    <span className="font-mono text-xs tracking-wide text-signal/90 uppercase">
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mb-12 max-w-2xl"
    >
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-text tracking-tight text-balance">
        {title}
      </h2>
      {lede && <p className="mt-4 text-text-dim leading-relaxed">{lede}</p>}
    </motion.div>
  );
}

export function Section({
  id,
  className = "",
  children,
}: PropsWithChildren<{ id: string; className?: string }>) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 py-24 sm:py-28 border-t border-line-soft ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl px-6">{children}</div>
    </section>
  );
}

export function Badge({
  children,
  tone = "neutral",
}: PropsWithChildren<{ tone?: "neutral" | "signal" | "data" | "detect" }>) {
  const tones: Record<string, string> = {
    neutral: "border-line text-text-dim bg-panel",
    signal: "border-signal/40 text-signal bg-signal-soft",
    data: "border-data/40 text-data bg-data-soft",
    detect: "border-detect/40 text-detect bg-detect/10",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[11px] tracking-wide uppercase ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function TraceBadges({ trace, activeIndex }: { trace: string[]; activeIndex?: number }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {trace.map((step, i) => (
        <span key={step} className="flex items-center gap-1.5">
          <span
            className={`font-mono text-[10px] tracking-wider uppercase rounded border px-2 py-1 transition-colors duration-300 ${
              activeIndex !== undefined && i <= activeIndex
                ? "border-signal/50 text-signal bg-signal-soft"
                : "border-line text-text-faint"
            }`}
          >
            {step}
          </span>
          {i < trace.length - 1 && (
            <span className="text-text-faint text-xs">&rarr;</span>
          )}
        </span>
      ))}
    </div>
  );
}
