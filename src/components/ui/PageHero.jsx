"use client";

import { motion } from "motion/react";
import { RevealSection } from "@/components/ui/RevealSection";
import { RevealText } from "@/components/ui/RevealText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { fadeUpAfter } from "@/animations/motion";
import { cn } from "@/utils/cn";

/**
 * Reusable hero for inner pages. Smaller / less typographically dominant
 * than the home Hero, but uses the same line/corner reveal pattern.
 */
export function PageHero({
  eyebrow,
  eyebrowAccent = "rust",
  title,
  subtitle,
  children,
  className,
}) {
  return (
    <RevealSection
      className={cn("bg-parchment", className)}
      innerClassName="mx-auto max-w-7xl px-5 sm:px-8 pt-36 pb-16 sm:pt-44 sm:pb-24 lg:pt-48 lg:pb-28"
    >
      {eyebrow && <Eyebrow accent={eyebrowAccent}>{eyebrow}</Eyebrow>}
      <h1 className="mt-6 max-w-5xl font-display text-[12vw] leading-[0.95] tracking-tight text-ink sm:mt-7 sm:text-7xl lg:text-[7rem]">
        <RevealText>{title}</RevealText>
      </h1>
      {subtitle && (
        <motion.p
          variants={fadeUpAfter(0.7)}
          className="mt-8 max-w-2xl text-balance text-lg text-ink-soft sm:text-xl"
        >
          {subtitle}
        </motion.p>
      )}
      {children && (
        <motion.div variants={fadeUpAfter(0.9)} className="mt-10">
          {children}
        </motion.div>
      )}
    </RevealSection>
  );
}
