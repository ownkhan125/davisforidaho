"use client";

import { motion } from "motion/react";
import { cn } from "@/utils/cn";
import { sectionRevealParent, lineDraw, EASE_LINE } from "@/animations/motion";

/**
 * Wraps a section with a cinematic timeline reveal:
 *   1. Top + bottom hairlines draw in horizontally
 *   2. L-shaped corner brackets stroke in (SVG pathLength)
 *   3. Children with `fadeUpAfter` / `wordRise` variants animate in after a built-in delay
 *
 * Children opt in via Motion variants — see `src/animations/motion.js`.
 */
export function RevealSection({
  children,
  className,
  innerClassName,
  id,
  showLines = true,
  showCorners = true,
  cornerTone, // optional: "light" | "dark" — defaults to evergreen on light, bg on dark
}) {
  const cornerColor =
    cornerTone === "light" ? "rgba(245,241,232,0.5)" : "rgba(31,58,46,0.45)";

  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={sectionRevealParent}
      className={cn("relative", className)}
    >
      {showLines && (
        <>
          <motion.span
            aria-hidden="true"
            variants={lineDraw}
            style={{ transformOrigin: "0% 50%" }}
            className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-border"
          />
          <motion.span
            aria-hidden="true"
            variants={lineDraw}
            style={{ transformOrigin: "100% 50%" }}
            className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-border"
          />
        </>
      )}

      {showCorners && (
        <>
          {/* Top-left bracket */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-4 sm:left-8 h-5 w-5 overflow-visible"
            viewBox="0 0 20 20"
            fill="none"
          >
            <motion.path
              d="M 0 20 L 0 0 L 20 0"
              stroke={cornerColor}
              strokeWidth="1"
              strokeLinecap="square"
              variants={{
                hidden: { pathLength: 0, opacity: 0 },
                visible: {
                  pathLength: 1,
                  opacity: 1,
                  transition: { duration: 0.9, ease: EASE_LINE, delay: 0.15 },
                },
              }}
            />
          </svg>
          {/* Bottom-right bracket */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-4 sm:right-8 h-5 w-5 overflow-visible"
            viewBox="0 0 20 20"
            fill="none"
          >
            <motion.path
              d="M 20 0 L 20 20 L 0 20"
              stroke={cornerColor}
              strokeWidth="1"
              strokeLinecap="square"
              variants={{
                hidden: { pathLength: 0, opacity: 0 },
                visible: {
                  pathLength: 1,
                  opacity: 1,
                  transition: { duration: 0.9, ease: EASE_LINE, delay: 0.2 },
                },
              }}
            />
          </svg>
        </>
      )}

      <div className={cn("relative", innerClassName)}>{children}</div>
    </motion.section>
  );
}
