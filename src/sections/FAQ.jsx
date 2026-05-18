"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { RevealSection } from "@/components/ui/RevealSection";
import { RevealText } from "@/components/ui/RevealText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { fadeUpAfter } from "@/animations/motion";

const ITEMS = [
  {
    q: "What does a Fourth District Judge do?",
    a: "The Fourth Judicial District covers Ada, Valley, Elmore, and Boise counties. District judges hear felony criminal cases, civil disputes, and appeals from magistrate courts. They play a critical role in upholding justice for our community.",
  },
  {
    q: "What qualifies Marcus Davis for the bench?",
    a: "Marcus brings over a decade of legal experience, including extensive courtroom practice as a federal and state prosecutor, and deep roots in Idaho's legal community. He is committed to applying the law fairly and impartially.",
  },
  {
    q: "Is this a partisan race?",
    a: "No. Judicial elections in Idaho are nonpartisan. Marcus Davis is running on his qualifications, experience, and commitment to fairness — not a party label.",
  },
  {
    q: "When is the election?",
    a: "Election Day is May 19, 2026. Early voting and absentee ballot options will be available. Check with your county elections office for details.",
  },
  {
    q: "How can I volunteer?",
    a: "We need help with door-knocking, phone banking, hosting house parties, and getting the word out. Visit the Volunteer page or sign up via the form below.",
  },
  {
    q: "How are donations used?",
    a: "Every dollar funds voter outreach, campaign materials, events, and digital advertising — keeping Marcus visible and accessible to voters across the district.",
  },
  {
    q: "How is my personal information protected?",
    a: "We collect only what's necessary to comply with election law and to keep you informed. We never sell your information. See our Privacy Policy for full details.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <RevealSection
      id="faq"
      className="bg-parchment"
      innerClassName="mx-auto max-w-7xl px-5 sm:px-8 py-28 sm:py-36"
    >
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-12 lg:gap-16">
        <div className="md:col-span-4">
          <Eyebrow>Frequently asked</Eyebrow>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl">
            <RevealText>Everything you need to know.</RevealText>
          </h2>
          <motion.p
            variants={fadeUpAfter(0.6)}
            className="mt-6 text-base text-ink-muted"
          >
            About the race, the district, and how to get involved before May 19,
            2026.
          </motion.p>
        </div>

        <div className="md:col-span-8">
          <ul className="border-t border-border">
            {ITEMS.map((item, i) => {
              const isOpen = open === i;
              return (
                <motion.li
                  key={i}
                  variants={fadeUpAfter(0.5 + i * 0.07)}
                  className="border-b border-border"
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-start justify-between gap-6 py-6 text-left"
                  >
                    <div className="flex items-start gap-5">
                      <span className="mt-1 font-display text-xs tracking-[0.3em] text-rust">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-lg text-ink transition-colors group-hover:text-evergreen sm:text-xl">
                        {item.q}
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`mt-2 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-border-strong text-ink-muted transition-all duration-500 ${
                        isOpen
                          ? "rotate-45 border-evergreen bg-evergreen text-bg"
                          : "group-hover:border-evergreen group-hover:text-evergreen"
                      }`}
                    >
                      +
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pl-14 pr-12 pb-7 text-base leading-relaxed text-ink-soft sm:text-lg">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </RevealSection>
  );
}
