"use client";

import { motion } from "motion/react";
import { cn } from "@/utils/cn";
import { EASE } from "@/animations/motion";

/**
 * Word-by-word split text reveal. Each word slides up from clipped strip.
 * Designed to be a child of a <RevealSection> — `wordRise` triggers after the parent's lines.
 */
export function RevealText({
  children,
  className,
  as = "span",
  delay = 0.45,
  stagger = 0.06,
  duration = 0.8,
}) {
  const text = typeof children === "string" ? children : "";
  const words = text.split(/(\s+)/); // keep whitespace

  const Tag = motion[as] ?? motion.span;

  return (
    <Tag
      className={cn("inline-block", className)}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: delay,
            staggerChildren: stagger,
          },
        },
      }}
    >
      {words.map((w, i) => {
        if (/^\s+$/.test(w)) return <span key={i}>{w}</span>;
        return (
          <span
            key={i}
            className="reveal-clip"
          >
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: "110%" },
                visible: {
                  y: "0%",
                  transition: { duration, ease: EASE },
                },
              }}
            >
              {w}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}
