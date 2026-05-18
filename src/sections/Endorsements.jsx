"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { RevealSection } from "@/components/ui/RevealSection";
import { RevealText } from "@/components/ui/RevealText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { fadeUpAfter } from "@/animations/motion";

const QUOTES = [
  {
    quote:
      "Marcus has the integrity, legal expertise, and temperament we need on the bench. He'll serve every Idahoan fairly.",
    author: "Hon. Karen Whittaker (Ret.)",
    role: "Former Idaho District Judge",
    avatar: "https://picsum.photos/seed/karen-whittaker-judge/240/240",
  },
  {
    quote:
      "I've watched Marcus in the courtroom — thorough, prepared, and respectful to every person who appears. That's the kind of judge we deserve.",
    author: "Daniel Reyes",
    role: "Idaho Trial Attorney",
    avatar: "https://picsum.photos/seed/daniel-reyes-attorney/240/240",
  },
  {
    quote:
      "Marcus understands Idaho values. His commitment to fairness and the rule of law is exactly what the Fourth District needs.",
    author: "Beth Carmichael",
    role: "Boise Community Leader",
    avatar: "https://picsum.photos/seed/beth-carmichael-leader/240/240",
  },
  {
    quote:
      "I've worked the other side of some of the most serious cases with Marcus. Always professional, always honest, always by the rules. He'd make a great judge.",
    author: "Jordan Pace",
    role: "Defense Attorney",
    avatar: "https://picsum.photos/seed/jordan-pace-defense/240/240",
  },
];

export function Endorsements() {
  return (
    <RevealSection
      id="endorsements"
      className="bg-parchment"
      innerClassName="mx-auto max-w-7xl px-5 sm:px-8 py-28 sm:py-36"
    >
      <div className="max-w-3xl">
        <Eyebrow>What people are saying</Eyebrow>
        <h2 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
          <RevealText>Voices for Davis.</RevealText>
        </h2>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-px bg-border md:grid-cols-2">
        {QUOTES.map((q, i) => (
          <motion.figure
            key={i}
            variants={fadeUpAfter(0.55 + i * 0.1)}
            className="group relative bg-bg p-8 sm:p-10 transition-colors duration-500 hover:bg-bg-deep"
          >
            <span className="font-display text-6xl leading-none text-rust/40 select-none">
              &ldquo;
            </span>
            <blockquote className="mt-2 text-lg leading-relaxed text-ink-soft sm:text-xl font-light">
              {q.quote}
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4 border-t border-border-soft pt-6">
              <Image
                src={q.avatar}
                alt={q.author}
                width={44}
                height={44}
                className="h-11 w-11 flex-shrink-0 rounded-full object-cover ring-1 ring-evergreen/25"
              />
              <div className="min-w-0">
                <div className="truncate text-sm font-medium text-ink">
                  {q.author}
                </div>
                <div className="truncate text-xs text-ink-muted">{q.role}</div>
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </RevealSection>
  );
}
