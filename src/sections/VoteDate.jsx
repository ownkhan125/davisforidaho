"use client";

import { motion } from "motion/react";
import { RevealSection } from "@/components/ui/RevealSection";
import { RevealText } from "@/components/ui/RevealText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { fadeUpAfter } from "@/animations/motion";

export function VoteDate() {
  return (
    <RevealSection
      id="vote"
      className="bg-bg-deep"
      innerClassName="mx-auto max-w-7xl px-5 sm:px-8 py-28 sm:py-36"
    >
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-end md:gap-12 lg:gap-16">
        <div className="md:col-span-7">
          <Eyebrow accent="rust">Save the date</Eyebrow>
          <h2 className="mt-5 font-display text-5xl leading-[0.95] tracking-tight text-ink sm:text-6xl md:text-7xl lg:text-[7rem]">
            <RevealText as="span" duration={0.95}>Vote Davis.</RevealText>
            <br />
            <span className="text-rust">
              <RevealText as="span" duration={0.95}>May 19, 2026.</RevealText>
            </span>
          </h2>
        </div>

        <div className="md:col-span-5">
          <motion.p
            variants={fadeUpAfter(0.6)}
            className="text-base leading-relaxed text-ink-soft sm:text-lg"
          >
            Judicial elections in Idaho are{" "}
            <span className="text-evergreen font-medium">nonpartisan</span> —
            every registered Idaho voter can vote for Marcus. Early voting and
            absentee ballot options will be available. Check with your county
            elections office for details.
          </motion.p>

          <motion.div
            variants={fadeUpAfter(0.75)}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Button href="/volunteer" variant="primary">
              Pledge Your Vote
            </Button>
            <Button href="/events" variant="ghost">
              Upcoming Events
            </Button>
          </motion.div>
        </div>
      </div>
    </RevealSection>
  );
}
