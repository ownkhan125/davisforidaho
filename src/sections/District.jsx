"use client";

import { motion } from "motion/react";
import { RevealSection } from "@/components/ui/RevealSection";
import { RevealText } from "@/components/ui/RevealText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { fadeUpAfter } from "@/animations/motion";

const COUNTIES = ["Ada", "Boise", "Elmore", "Valley"];
const CITIES = [
  "Boise",
  "Meridian",
  "Eagle",
  "Kuna",
  "Mountain Home",
  "McCall",
  "Cascade",
];

export function District() {
  return (
    <RevealSection
      id="district"
      className="bg-parchment"
      innerClassName="mx-auto max-w-7xl px-5 sm:px-8 py-28 sm:py-36"
    >
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-12 lg:gap-16">
        <div className="md:col-span-5">
          <Eyebrow>The district</Eyebrow>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">
            <RevealText>About the Fourth Judicial District.</RevealText>
          </h2>
        </div>

        <div className="md:col-span-7">
          <motion.p
            variants={fadeUpAfter(0.55)}
            className="text-base leading-relaxed text-ink-soft sm:text-lg"
          >
            The Fourth Judicial District is a state trial-court district serving{" "}
            <span className="text-evergreen font-medium">Ada</span>,{" "}
            <span className="text-evergreen font-medium">Boise</span>,{" "}
            <span className="text-evergreen font-medium">Elmore</span>, and{" "}
            <span className="text-evergreen font-medium">Valley</span> counties
            — Idaho&apos;s fastest-growing region.
          </motion.p>

          <motion.p
            variants={fadeUpAfter(0.7)}
            className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            District judges handle a large and diverse caseload: serious
            criminal cases, civil disputes, family law, and juvenile matters.
            The decisions made here affect everyday life — public safety,
            families, property, and the community&apos;s trust in our courts.
          </motion.p>

          <motion.div
            variants={fadeUpAfter(0.85)}
            className="mt-10 grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-4"
          >
            {COUNTIES.map((c) => (
              <div
                key={c}
                className="bg-bg p-5 text-center transition-colors duration-300 hover:bg-evergreen-tint"
              >
                <div className="font-display text-2xl text-evergreen">{c}</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                  County
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            variants={fadeUpAfter(0.95)}
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            <span className="text-[11px] uppercase tracking-[0.22em] text-ink-faint mr-2">
              Serving
            </span>
            {CITIES.map((city) => (
              <span
                key={city}
                className="inline-flex items-center rounded-full border border-border bg-bg px-3 py-1 text-xs text-ink-soft transition-colors hover:border-evergreen hover:text-evergreen"
              >
                {city}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </RevealSection>
  );
}
