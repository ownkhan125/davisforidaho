"use client";

import { motion } from "motion/react";
import { cn } from "@/utils/cn";
import { fadeUpAfter, EASE_LINE } from "@/animations/motion";

const accents = {
  rust: "bg-rust",
  evergreen: "bg-evergreen",
  ink: "bg-ink",
  light: "bg-bg/70",
};

/**
 * Editorial eyebrow label: animated hairline indicator + uppercase label.
 * Replaces the previous round-dot pattern with a refined, more premium mark.
 * The hairline grows from 0 → full width when the parent section reveals.
 */
export function Eyebrow({
  children,
  className,
  accent = "rust",
  lineLength = "w-7",
}) {
  const lineBg = accents[accent] || accents.rust;

  return (
    <motion.div
      variants={fadeUpAfter(0.3)}
      className={cn(
        "inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-ink-muted",
        className,
      )}
    >
      <motion.span
        aria-hidden="true"
        variants={{
          hidden: { scaleX: 0 },
          visible: {
            scaleX: 1,
            transition: { duration: 0.7, ease: EASE_LINE, delay: 0.5 },
          },
        }}
        style={{ transformOrigin: "0% 50%" }}
        className={cn("inline-block h-px", lineLength, lineBg)}
      />
      <span>{children}</span>
    </motion.div>
  );
}
