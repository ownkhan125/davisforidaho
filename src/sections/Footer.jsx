"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { RevealSection } from "@/components/ui/RevealSection";
import { fadeUpAfter } from "@/animations/motion";

const CAMPAIGN_LINKS = [
  { label: "About Marcus", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "News", href: "/news" },
  { label: "Social Media Posts", href: "/social-media-posts" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "Donate", href: "/donate" },
  { label: "Ask Davis", href: "/ask" },
  { label: "Contact", href: "/contact" },
];

const LEGAL_LINKS = [
  { label: "FAQ", href: "/faq" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

export function Footer() {
  return (
    <RevealSection
      className="bg-parchment text-ink"
      innerClassName="mx-auto max-w-7xl px-5 sm:px-8 pt-24 pb-10"
      showCorners={false}
    >
      <div className="grid grid-cols-2 gap-10 sm:grid-cols-12">
        {/* Brand */}
        <motion.div
          variants={fadeUpAfter(0.45)}
          className="col-span-2 sm:col-span-5"
        >
          <Link href="/" className="group inline-flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-evergreen text-bg font-display text-base transition-transform duration-500 group-hover:scale-105">
              MD
            </span>
            <div className="leading-none">
              <div className="font-display text-2xl text-ink">
                Davis<span className="text-rust">.</span>
              </div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-ink-muted mt-1">
                for Idaho
              </div>
            </div>
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink-muted">
            Fourth District Judge · Idaho. Experienced federal and state
            prosecutor committed to fairness, integrity, and the rule of law.
          </p>
        </motion.div>

        {/* Campaign */}
        <motion.div
          variants={fadeUpAfter(0.55)}
          className="col-span-1 sm:col-span-3"
        >
          <h4 className="text-[10px] uppercase tracking-[0.22em] text-ink-faint">
            The Campaign
          </h4>
          <ul className="mt-5 space-y-3">
            {CAMPAIGN_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="group inline-flex items-center gap-2 text-sm text-ink-soft transition-colors hover:text-evergreen"
                >
                  <span className="h-px w-3 bg-border-strong transition-all duration-500 group-hover:w-6 group-hover:bg-evergreen" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Contact */}
        <motion.div
          variants={fadeUpAfter(0.65)}
          className="col-span-2 sm:col-span-4"
        >
          <h4 className="text-[10px] uppercase tracking-[0.22em] text-ink-faint">
            Contact
          </h4>
          <ul className="mt-5 space-y-4 text-sm">
            <li>
              <div className="text-[10px] uppercase tracking-[0.22em] text-ink-faint">
                Phone
              </div>
              <a
                href="tel:+12085550199"
                className="mt-1 inline-block text-ink-soft hover:text-evergreen transition-colors"
              >
                (208) 555-0199
              </a>
            </li>
            <li>
              <div className="text-[10px] uppercase tracking-[0.22em] text-ink-faint">
                Email
              </div>
              <a
                href="mailto:marcus@davisforidaho.com"
                className="mt-1 inline-block text-ink-soft hover:text-evergreen transition-colors"
              >
                marcus@davisforidaho.com
              </a>
            </li>
            <li>
              <div className="text-[10px] uppercase tracking-[0.22em] text-ink-faint">
                Mailing Address
              </div>
              <p className="mt-1 text-ink-soft">
                Davis For Idaho
                <br />
                P.O. Box 240118
                <br />
                Boise, ID 83724
              </p>
            </li>
          </ul>
        </motion.div>
      </div>

      {/* Bottom row */}
      <motion.div
        variants={fadeUpAfter(0.8)}
        className="mt-16 flex flex-col-reverse items-start justify-between gap-6 border-t border-border-soft pt-6 sm:flex-row sm:items-center"
      >
        <p className="text-[10px] uppercase tracking-[0.22em] text-ink-faint">
          © 2026 Davis for Idaho. All rights reserved. Paid for by Davis for
          Idaho.
        </p>
        <div className="flex flex-wrap items-center gap-5 text-[10px] uppercase tracking-[0.22em] text-ink-muted">
          {LEGAL_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="hover:text-evergreen transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </motion.div>
    </RevealSection>
  );
}
