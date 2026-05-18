"use client";

import { motion } from "motion/react";
import { RevealSection } from "@/components/ui/RevealSection";
import { RevealText } from "@/components/ui/RevealText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { fadeUpAfter } from "@/animations/motion";

const CARDS = [
  {
    n: "I",
    label: "Volunteer",
    title: "Knock doors. Call neighbors. Win Idaho.",
    href: "/volunteer",
    cta: "Volunteer Now",
  },
  {
    n: "II",
    label: "Events",
    title: "Meet Marcus across the Fourth District.",
    href: "/events",
    cta: "Upcoming Events",
  },
  {
    n: "III",
    label: "Contact",
    title: "Got a question? Ask Marcus directly.",
    href: "/contact",
    cta: "Get In Touch",
  },
];

export function CTA() {
  return (
    <RevealSection
      id="volunteer"
      className="bg-ink text-bg"
      innerClassName="mx-auto max-w-7xl px-5 sm:px-8 py-28 sm:py-36"
    >
      <div className="max-w-3xl">
        <Eyebrow accent="rust" className="text-bg/70">
          Join the campaign
        </Eyebrow>
        <h2 className="mt-5 font-display text-5xl leading-[0.98] tracking-tight text-bg sm:text-6xl lg:text-7xl">
          <RevealText>A judge you can trust — built by people like you.</RevealText>
        </h2>
        <motion.p
          variants={fadeUpAfter(0.6)}
          className="mt-6 max-w-2xl text-base leading-relaxed text-bg/75 sm:text-lg"
        >
          This campaign runs on volunteers, neighbors, and small-dollar donors.
          Pick a way to get involved — every action counts before May 19, 2026.
        </motion.p>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-px bg-bg/15 md:grid-cols-3">
        {CARDS.map((c, i) => (
          <motion.a
            key={c.n}
            href={c.href}
            variants={fadeUpAfter(0.55 + i * 0.1)}
            className="group relative flex flex-col justify-between bg-ink p-7 sm:p-8 lg:p-10 transition-colors duration-500 hover:bg-evergreen min-h-[260px]"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="font-display text-xs tracking-[0.3em] text-rust-soft">
                  {c.n}
                </span>
                <div className="mt-2 text-xs uppercase tracking-[0.22em] text-bg/70">
                  {c.label}
                </div>
              </div>
              <span className="relative inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-bg/30 text-bg/80 transition-colors duration-500 group-hover:border-bg group-hover:text-evergreen">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-bottom scale-y-0 rounded-full bg-bg transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-y-100"
                />
                <ArrowIcon
                  dir="up-right"
                  strokeWidth={1.4}
                  className="relative z-10 h-3.5 w-3.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-12 group-hover:scale-110"
                />
              </span>
            </div>
            <div>
              <h3 className="font-display text-2xl leading-tight text-bg sm:text-3xl">
                {c.title}
              </h3>
              <div className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-bg/80 group-hover:text-bg">
                {c.cta}
                <span
                  aria-hidden="true"
                  className="block h-px w-8 bg-bg/40 transition-all duration-500 group-hover:w-16 group-hover:bg-bg"
                />
              </div>
            </div>
          </motion.a>
        ))}
      </div>

      <motion.div
        variants={fadeUpAfter(0.95)}
        className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-bg/15 pt-10"
      >
        <p className="max-w-md text-sm text-bg/70">
          Prefer to chip in? Every dollar funds outreach across the Fourth
          District.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button href="/donate" variant="rust">
            Donate
          </Button>
          <Button href="/contact" variant="outline">
            Contact Us
          </Button>
        </div>
      </motion.div>
    </RevealSection>
  );
}
