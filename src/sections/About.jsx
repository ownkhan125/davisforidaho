"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { RevealSection } from "@/components/ui/RevealSection";
import { RevealText } from "@/components/ui/RevealText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { fadeUp, fadeUpAfter, scaleIn } from "@/animations/motion";

const BIO = [
  "Marcus Davis is an Assistant United States Attorney in the District of Idaho. Every day, he prosecutes serious federal crimes — drug trafficking, firearms offenses, fraud, and identity theft — to keep Idaho families safe.",
  "Before joining the U.S. Attorney's Office, Marcus served as a Deputy Attorney General in Idaho's Special Prosecutions Unit, holding public officials and private citizens equally accountable under the law.",
  "He earned his law degree from the University of Idaho, has been licensed to practice law in Idaho since 2014, and served in the U.S. Marine Corps — service that instilled the discipline and integrity he brings to every case.",
];

export function About() {
  return (
    <RevealSection
      id="about"
      className="bg-parchment"
      innerClassName="mx-auto max-w-7xl px-5 sm:px-8 py-28 sm:py-36"
    >
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-10 lg:gap-16">
        {/* Left: portrait card */}
        <motion.div
          variants={scaleIn}
          className="mx-auto w-full max-w-md md:col-span-5 md:mx-0 md:max-w-none"
        >
          <div className="group relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-border bg-evergreen">
              <Image
                src="https://picsum.photos/seed/marcus-davis-judge-portrait/900/1125"
                alt="Marcus Davis, candidate for Idaho Fourth Judicial District Judge"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
                className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
              />
              {/* warm color overlay for brand consistency */}
              <div
                className="absolute inset-0 mix-blend-multiply"
                style={{
                  background:
                    "linear-gradient(160deg, rgba(31,58,46,0.35) 0%, rgba(20,32,26,0.55) 100%)",
                }}
              />
              {/* gradient at bottom for text legibility */}
              <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-evergreen via-evergreen/55 to-transparent" />

              <div className="absolute inset-0 flex items-end p-7 sm:p-10">
                <div className="flex w-full flex-col gap-2 text-bg">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-bg/75">
                    Candidate
                  </span>
                  <span className="font-display text-4xl leading-[0.95] sm:text-5xl">
                    Marcus<br />Davis<span className="text-rust-soft">.</span>
                  </span>
                </div>
              </div>
              {/* watermark monogram */}
              <div className="pointer-events-none absolute right-5 top-4 select-none font-display text-[7rem] leading-none text-bg/15 sm:text-[9rem]">
                MD
              </div>
              {/* corner ticks */}
              <span className="pointer-events-none absolute left-4 top-4 h-4 w-px bg-bg/40" />
              <span className="pointer-events-none absolute left-4 top-4 h-px w-4 bg-bg/40" />
              <span className="pointer-events-none absolute right-4 bottom-4 h-4 w-px bg-bg/40" />
              <span className="pointer-events-none absolute right-4 bottom-4 h-px w-4 bg-bg/40" />
            </div>
            <motion.div
              variants={fadeUpAfter(0.7)}
              className="mt-4 grid grid-cols-3 divide-x divide-border border-y border-border text-center"
            >
              {[
                { v: "10+", l: "Years practicing" },
                { v: "U.S.", l: "Marine Corps" },
                { v: "9th", l: "Circuit cases" },
              ].map((s) => (
                <div key={s.l} className="px-3 py-4">
                  <div className="font-display text-2xl text-evergreen">{s.v}</div>
                  <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                    {s.l}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Right: copy */}
        <div className="md:col-span-7">
          <Eyebrow>Meet the candidate</Eyebrow>

          <h2 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            <RevealText>Meet Marcus Davis.</RevealText>
          </h2>

          <div className="mt-8 space-y-5 max-w-xl">
            {BIO.map((p, i) => (
              <motion.p
                key={i}
                variants={fadeUpAfter(0.55 + i * 0.12)}
                className="text-base leading-relaxed text-ink-soft sm:text-lg"
              >
                {p}
              </motion.p>
            ))}
          </div>

          <motion.div variants={fadeUpAfter(0.95)} className="mt-10 flex gap-3">
            <Button href="/about" variant="primary">
              More About Marcus
            </Button>
          </motion.div>
        </div>
      </div>
    </RevealSection>
  );
}
