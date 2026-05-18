"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { RevealSection } from "@/components/ui/RevealSection";
import { RevealText } from "@/components/ui/RevealText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { fadeUpAfter, scaleIn } from "@/animations/motion";

const BIO_PARAGRAPHS = [
  "Marcus Davis is an Assistant United States Attorney in the District of Idaho. Every day, he prosecutes serious federal crimes — drug trafficking, firearms offenses, fraud, and identity theft — to keep Idaho families safe.",
  "Before joining the U.S. Attorney's Office, Marcus served as a Deputy Attorney General in Idaho's Special Prosecutions Unit, holding public officials and private citizens equally accountable under the law.",
  "He earned his law degree from the University of Idaho and has been licensed to practice law in Idaho since 2014. Marcus is an active member of the Idaho State Bar and has served on the Professional Conduct Board since 2019, promoting civility and high standards of practice.",
  "Marcus served in the U.S. Marine Corps as an Intelligence Specialist, Imagery Analyst, and Arabic Linguist — service that instilled the discipline and integrity he brings to every case.",
];

const QUALITIES = [
  {
    label: "Experienced.",
    body:
      "Hundreds of complex felony cases across trial and appellate courts — including arguing before the Ninth Circuit Court of Appeals.",
  },
  {
    label: "Ethical.",
    body:
      "Active service on the Idaho State Bar's Professional Conduct Board since 2019. The same standard for every party in his courtroom.",
  },
  {
    label: "Fair.",
    body:
      "A career built listening before deciding — and explaining the law clearly enough that people can follow how a ruling was reached.",
  },
];

export function ClientAboutSections({ career }) {
  return (
    <>
      {/* Bio + portrait */}
      <RevealSection
        className="bg-parchment"
        innerClassName="mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32"
      >
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-10 lg:gap-16">
          <motion.div
            variants={scaleIn}
            className="mx-auto w-full max-w-md md:col-span-5 md:mx-0 md:max-w-none"
          >
            <div className="group relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-border bg-evergreen">
                <Image
                  src="https://picsum.photos/seed/marcus-davis-about-portrait/900/1125"
                  alt="Marcus Davis portrait"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
                  className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
                />
                <div
                  className="absolute inset-0 mix-blend-multiply"
                  style={{
                    background:
                      "linear-gradient(160deg, rgba(31,58,46,0.30) 0%, rgba(20,32,26,0.55) 100%)",
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-evergreen via-evergreen/55 to-transparent" />
                <div className="absolute inset-0 flex items-end p-7 sm:p-10">
                  <div className="flex w-full flex-col gap-2 text-bg">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-bg/75">
                      Candidate
                    </span>
                    <span className="font-display text-4xl leading-[0.95] sm:text-5xl">
                      Marcus
                      <br />
                      Davis<span className="text-rust-soft">.</span>
                    </span>
                  </div>
                </div>
                <div className="pointer-events-none absolute right-5 top-4 select-none font-display text-[7rem] leading-none text-bg/15 sm:text-[9rem]">
                  MD
                </div>
              </div>
            </div>
          </motion.div>

          <div className="md:col-span-7">
            <Eyebrow>Biography</Eyebrow>
            <h2 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">
              <RevealText>Meet Marcus Davis.</RevealText>
            </h2>
            <div className="mt-8 space-y-5 max-w-xl">
              {BIO_PARAGRAPHS.map((p, i) => (
                <motion.p
                  key={i}
                  variants={fadeUpAfter(0.55 + i * 0.08)}
                  className="text-base leading-relaxed text-ink-soft sm:text-lg"
                >
                  {p}
                </motion.p>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Career Timeline */}
      <RevealSection
        className="bg-bg-deep"
        innerClassName="mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32"
      >
        <div className="max-w-3xl">
          <Eyebrow accent="rust">The career</Eyebrow>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            <RevealText>A career earned one case at a time.</RevealText>
          </h2>
        </div>

        <div className="mt-16">
          <ol className="relative">
            <span className="pointer-events-none absolute left-[7px] top-1 bottom-1 w-px bg-border-strong sm:left-3" />
            {career.map((c, i) => (
              <motion.li
                key={c.year}
                variants={fadeUpAfter(0.55 + i * 0.1)}
                className="relative pb-12 pl-10 sm:pl-16 last:pb-0"
              >
                <span className="absolute left-0 top-1.5 inline-flex h-4 w-4 items-center justify-center rounded-full border border-evergreen bg-bg-deep sm:left-1 sm:h-5 sm:w-5">
                  <span className="block h-1.5 w-1.5 rounded-full bg-evergreen" />
                </span>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:gap-8">
                  <div className="md:col-span-3">
                    <div className="font-display text-3xl text-evergreen">{c.year}</div>
                  </div>
                  <div className="md:col-span-9">
                    <h3 className="font-display text-xl leading-tight text-ink sm:text-2xl">
                      {c.title}
                    </h3>
                    <div className="mt-1 text-[11px] uppercase tracking-[0.22em] text-rust">
                      {c.role}
                    </div>
                    <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
                      {c.body}
                    </p>
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </RevealSection>

      {/* Three qualities */}
      <RevealSection
        className="bg-parchment"
        innerClassName="mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32"
      >
        <div className="max-w-3xl">
          <Eyebrow>The principles</Eyebrow>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            <RevealText>Experienced. Ethical. Fair.</RevealText>
          </h2>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-px bg-border md:grid-cols-3">
          {QUALITIES.map((q, i) => (
            <motion.div
              key={q.label}
              variants={fadeUpAfter(0.55 + i * 0.1)}
              className="bg-parchment p-8 sm:p-10"
            >
              <div className="font-display text-3xl text-evergreen sm:text-4xl">
                {q.label}
              </div>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                {q.body}
              </p>
            </motion.div>
          ))}
        </div>
      </RevealSection>
    </>
  );
}
