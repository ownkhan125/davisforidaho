"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { RevealSection } from "@/components/ui/RevealSection";
import { fadeUpAfter } from "@/animations/motion";

export function FaqList({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <RevealSection
      className="bg-parchment"
      innerClassName="mx-auto max-w-4xl px-5 sm:px-8 py-24 sm:py-32"
    >
      <ul className="border-t border-border">
        {items.map((item, i) => {
          const isOpen = open === i;
          return (
            <motion.li
              key={i}
              variants={fadeUpAfter(0.45 + i * 0.05)}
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
    </RevealSection>
  );
}
