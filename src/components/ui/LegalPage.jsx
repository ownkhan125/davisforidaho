"use client";

import { motion } from "motion/react";
import { RevealSection } from "@/components/ui/RevealSection";
import { fadeUpAfter } from "@/animations/motion";

/**
 * Shared layout for legal/text pages (Privacy, Terms).
 * Pass `sections` as [{ heading, paragraphs: [string, ...] }, ...]
 */
export function LegalPage({ updated, sections }) {
  return (
    <RevealSection
      className="bg-parchment"
      innerClassName="mx-auto max-w-3xl px-5 sm:px-8 py-20 sm:py-28"
    >
      <motion.p
        variants={fadeUpAfter(0.35)}
        className="text-[11px] uppercase tracking-[0.22em] text-ink-faint"
      >
        Last updated · {updated}
      </motion.p>

      <div className="mt-12 space-y-12">
        {sections.map((s, i) => (
          <motion.section
            key={i}
            variants={fadeUpAfter(0.45 + i * 0.04)}
            className="border-t border-border pt-10 first:border-t-0 first:pt-0"
          >
            <h2 className="font-display text-2xl leading-tight text-ink sm:text-3xl">
              {s.heading}
            </h2>
            <div className="mt-5 space-y-4">
              {s.paragraphs.map((p, j) => (
                <p key={j} className="text-base leading-relaxed text-ink-soft">
                  {p}
                </p>
              ))}
            </div>
          </motion.section>
        ))}
      </div>
    </RevealSection>
  );
}
