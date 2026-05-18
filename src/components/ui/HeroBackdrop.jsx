"use client";

import Image from "next/image";
import { motion } from "motion/react";

const PARTICLES = [
  { top: "14%", left: "18%", size: 4, delay: 0, dur: 9 },
  { top: "72%", left: "10%", size: 6, delay: 4, dur: 11 },
  { top: "28%", right: "14%", size: 4, delay: 2, dur: 8 },
  { top: "60%", right: "22%", size: 8, delay: 6, dur: 12 },
  { top: "85%", left: "45%", size: 4, delay: 3, dur: 10 },
  { top: "20%", left: "55%", size: 5, delay: 5, dur: 13 },
];

/**
 * Cinematic Hero backdrop:
 *  - faint landscape image (8% opacity)
 *  - dotted grid with radial mask fade-out
 *  - 3 aurora blobs that drift on infinite loops (Motion)
 *  - shimmer wash gradient
 *  - ambient floating particles
 *  - vignette
 *
 * All elements are decorative, pointer-events disabled, and GPU-friendly
 * (transform/opacity only). Honors prefers-reduced-motion via globals.css.
 */
export function HeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* faint landscape texture */}
      <div className="absolute inset-0 opacity-[0.08]">
        <Image
          src="https://picsum.photos/seed/idaho-mountains-davis-hero/1920/1200"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* dotted grid */}
      <div className="absolute inset-0 hero-dot-grid" />

      {/* shimmer wash */}
      <div className="absolute inset-0 hero-shimmer mix-blend-multiply" />

      {/* aurora — evergreen, drifts top-left */}
      <motion.div
        className="absolute rounded-full bg-evergreen will-change-transform"
        style={{
          top: "5%",
          left: "-15%",
          width: "55vw",
          height: "55vw",
          maxWidth: 640,
          maxHeight: 640,
          filter: "blur(110px)",
          opacity: 0.11,
        }}
        animate={{
          x: [0, 50, 10, 0],
          y: [0, -30, 25, 0],
          scale: [1, 1.08, 0.95, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* aurora — rust, drifts right-middle */}
      <motion.div
        className="absolute rounded-full bg-rust will-change-transform"
        style={{
          top: "30%",
          right: "-12%",
          width: "48vw",
          height: "48vw",
          maxWidth: 540,
          maxHeight: 540,
          filter: "blur(110px)",
          opacity: 0.1,
        }}
        animate={{
          x: [0, -55, 20, 0],
          y: [0, 40, -20, 0],
          scale: [1, 0.95, 1.1, 1],
        }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* aurora — soft evergreen, drifts bottom-center */}
      <motion.div
        className="absolute rounded-full bg-evergreen-soft will-change-transform"
        style={{
          bottom: "-18%",
          left: "30%",
          width: "55vw",
          height: "55vw",
          maxWidth: 600,
          maxHeight: 600,
          filter: "blur(120px)",
          opacity: 0.09,
        }}
        animate={{
          x: [0, 30, -30, 0],
          y: [0, -40, 20, 0],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* ambient particles */}
      {PARTICLES.map((p, i) => (
        <motion.span
          key={i}
          className="absolute block rounded-full bg-evergreen will-change-transform"
          style={{
            top: p.top,
            left: p.left,
            right: p.right,
            width: p.size,
            height: p.size,
            opacity: 0.22,
            filter: "blur(0.5px)",
          }}
          animate={{
            y: [0, -50, 0],
            opacity: [0.12, 0.4, 0.12],
          }}
          transition={{
            duration: p.dur,
            repeat: Infinity,
            ease: "easeInOut",
            delay: p.delay,
          }}
        />
      ))}

      {/* cinematic vignette */}
      <div className="absolute inset-0 hero-vignette" />
    </div>
  );
}
