"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { RevealSection } from "@/components/ui/RevealSection";
import { RevealText } from "@/components/ui/RevealText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { fadeUpAfter } from "@/animations/motion";

/**
 * Compact CTA band used at the bottom of inner pages.
 */
export function PageCta({
  eyebrow = "Join the campaign",
  title,
  subtitle,
  primary,
  secondary,
  tone = "dark",
}) {
  const isDark = tone === "dark";
  return (
    <RevealSection
      className={isDark ? "bg-ink text-bg" : "bg-bg-deep text-ink"}
      innerClassName="mx-auto max-w-7xl px-5 sm:px-8 py-20 sm:py-28"
    >
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end md:gap-12">
        <div className="md:col-span-8">
          <Eyebrow accent="rust" className={isDark ? "text-bg/70" : ""}>
            {eyebrow}
          </Eyebrow>
          <h2
            className={`mt-5 font-display text-4xl leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl ${
              isDark ? "text-bg" : "text-ink"
            }`}
          >
            <RevealText>{title}</RevealText>
          </h2>
          {subtitle && (
            <motion.p
              variants={fadeUpAfter(0.6)}
              className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${
                isDark ? "text-bg/75" : "text-ink-soft"
              }`}
            >
              {subtitle}
            </motion.p>
          )}
        </div>

        <motion.div
          variants={fadeUpAfter(0.75)}
          className="flex flex-wrap items-center gap-3 md:col-span-4 md:justify-end"
        >
          {primary && (
            <Button as={Link} href={primary.href} variant={isDark ? "rust" : "primary"}>
              {primary.label}
            </Button>
          )}
          {secondary && (
            <Button
              as={Link}
              href={secondary.href}
              variant={isDark ? "outline" : "ghost"}
            >
              {secondary.label}
            </Button>
          )}
        </motion.div>
      </div>
    </RevealSection>
  );
}
