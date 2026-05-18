"use client";

import { motion } from "motion/react";
import { RevealSection } from "@/components/ui/RevealSection";
import { RevealText } from "@/components/ui/RevealText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { fadeUpAfter } from "@/animations/motion";

const REASONS = [
  {
    label: "Caseload",
    body: "The next district judge will hear serious criminal cases, complex civil disputes, and post-conviction matters. Experience matters.",
  },
  {
    label: "Track record",
    body: "Marcus has held drug traffickers, violent offenders, and corrupt officials accountable while respecting constitutional rights and due process.",
  },
  {
    label: "Judicial restraint",
    body: "He will apply the laws as written — not legislate from the bench. Every person treated equally, regardless of status or background.",
  },
];

export function WhyMatters() {
  return (
    <RevealSection
      id="why"
      className="bg-evergreen text-bg"
      innerClassName="mx-auto max-w-7xl px-5 sm:px-8 py-28 sm:py-36"
    >
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-12 lg:gap-16">
        <div className="md:col-span-5">
          <Eyebrow accent="rust" className="text-bg/70">
            Why this race matters
          </Eyebrow>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-bg sm:text-5xl lg:text-6xl">
            <RevealText>Trust. Stability. The rule of law.</RevealText>
          </h2>
          <motion.p
            variants={fadeUpAfter(0.6)}
            className="mt-6 max-w-md text-base leading-relaxed text-bg/80 sm:text-lg"
          >
            Judges must combine deep legal experience with humility, efficiency,
            and a steady commitment to the rule of law. This race is about
            confidence in Idaho&apos;s courts — not politics.
          </motion.p>
        </div>

        <div className="md:col-span-7 space-y-px bg-bg/15">
          {REASONS.map((r, i) => (
            <motion.div
              key={r.label}
              variants={fadeUpAfter(0.55 + i * 0.12)}
              className="group bg-evergreen p-6 sm:p-8 transition-colors duration-500 hover:bg-evergreen-soft"
            >
              <div className="flex items-start gap-6 sm:gap-10">
                <div className="flex-shrink-0">
                  <span className="font-display text-xs uppercase tracking-[0.3em] text-rust-soft">
                    0{i + 1}
                  </span>
                  <div className="mt-2 text-sm font-medium uppercase tracking-[0.2em] text-bg">
                    {r.label}
                  </div>
                </div>
                <p className="text-base leading-relaxed text-bg/85 sm:text-lg">
                  {r.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
