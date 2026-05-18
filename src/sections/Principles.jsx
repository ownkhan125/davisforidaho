"use client";

import { motion } from "motion/react";
import { RevealSection } from "@/components/ui/RevealSection";
import { RevealText } from "@/components/ui/RevealText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { fadeUpAfter } from "@/animations/motion";

const PRINCIPLES = [
  {
    n: "I",
    title: "Experience in the Courtroom",
    body: "Marcus has spent his career in trial and appellate courts, prosecuting serious crimes and arguing complex legal questions before state and federal judges.",
  },
  {
    n: "II",
    title: "Ethics and Accountability",
    body: "In the Special Prosecutions Unit, Marcus held public officials and private citizens to the same standard. No one is above the law — and that principle will follow him to the bench.",
  },
  {
    n: "III",
    title: "Fairness and Respect",
    body: "Marcus listens carefully, ensures both sides are heard, and applies the law consistently. People should leave court — even when they lose — knowing they were heard.",
  },
  {
    n: "IV",
    title: "A Proven Record",
    body: "Marcus has successfully prosecuted some of Idaho's most serious cases — protecting families, upholding the Constitution, and building real judicial-grade experience.",
  },
];

export function Principles() {
  return (
    <RevealSection
      id="principles"
      className="bg-bg-deep"
      innerClassName="mx-auto max-w-7xl px-5 sm:px-8 py-28 sm:py-36"
    >
      <div className="max-w-3xl">
        <Eyebrow accent="rust">Four guiding principles</Eyebrow>
        <h2 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
          <RevealText>How Marcus Will Serve.</RevealText>
        </h2>
        <motion.p
          variants={fadeUpAfter(0.6)}
          className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg"
        >
          Four principles — earned in the courtroom, built on the rule of law,
          and carried into every ruling the bench will demand.
        </motion.p>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-px bg-border-strong sm:grid-cols-2">
        {PRINCIPLES.map((p, i) => (
          <motion.article
            key={p.n}
            variants={fadeUpAfter(0.55 + i * 0.1)}
            className="group relative bg-bg-deep p-8 sm:p-10 transition-colors duration-500 hover:bg-bg"
          >
            <div className="flex items-start justify-between gap-6">
              <span className="font-display text-sm tracking-[0.3em] text-rust">
                {p.n}
              </span>
              <span className="relative inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-border text-ink-soft transition-colors duration-500 group-hover:border-evergreen group-hover:text-bg">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-bottom scale-y-0 rounded-full bg-evergreen transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-y-100"
                />
                <ArrowIcon
                  dir="up-right"
                  strokeWidth={1.4}
                  className="relative z-10 h-3.5 w-3.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-12 group-hover:scale-110"
                />
              </span>
            </div>
            <h3 className="mt-8 font-display text-2xl leading-tight text-ink sm:text-3xl">
              {p.title}
            </h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
              {p.body}
            </p>
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-px w-0 bg-evergreen transition-all duration-700 ease-out group-hover:w-full"
            />
          </motion.article>
        ))}
      </div>
    </RevealSection>
  );
}
