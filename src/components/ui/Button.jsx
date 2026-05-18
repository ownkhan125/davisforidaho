"use client";

import { useMemo, useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";
import { cn } from "@/utils/cn";

/**
 * Premium animated button.
 *
 * - Magnetic mouse-follow (spring physics)
 * - Sliding fill panel from bottom on hover
 * - Duplicated text that flips vertically — guarantees contrast at every frame
 * - Diagonal shine sweep across the surface
 * - Variant-baked glow shadow (Tailwind picks up arbitrary values at build time)
 */

const variants = {
  primary: {
    base:
      "bg-evergreen text-bg border-evergreen " +
      "hover:shadow-[0_18px_38px_-14px_rgba(31,58,46,0.55)]",
    fill: "bg-rust",
    hoverText: "text-bg",
    shine: "via-bg/30",
  },
  rust: {
    base:
      "bg-rust text-bg border-rust " +
      "hover:shadow-[0_18px_38px_-14px_rgba(184,98,59,0.55)]",
    fill: "bg-evergreen",
    hoverText: "text-bg",
    shine: "via-bg/30",
  },
  ghost: {
    base:
      "bg-transparent text-ink border-border-strong " +
      "hover:shadow-[0_18px_38px_-16px_rgba(20,32,26,0.35)] " +
      "hover:border-ink",
    fill: "bg-ink",
    hoverText: "text-bg",
    shine: "via-ink/20",
  },
  outline: {
    base:
      "bg-transparent text-bg border-bg/45 " +
      "hover:border-bg " +
      "hover:shadow-[0_18px_38px_-12px_rgba(245,241,232,0.35)]",
    fill: "bg-bg",
    hoverText: "text-evergreen",
    shine: "via-bg/40",
  },
};

const EASE = "cubic-bezier(0.65,0,0.35,1)";

export function Button({
  as,
  href,
  variant = "primary",
  magnetic = true,
  showArrow = true,
  className,
  children,
  onMouseMove: userOnMouseMove,
  onMouseLeave: userOnMouseLeave,
  ...props
}) {
  const v = variants[variant] || variants.primary;
  const ref = useRef(null);

  // Auto-resolve element: explicit `as` wins, else use Link for internal
  // routes, <a> for external/hash, <button> otherwise.
  const Component =
    as ||
    (href
      ? href.startsWith("/")
        ? Link
        : "a"
      : "button");
  if (href) props.href = href;

  // Magnetic motion values (button)
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  // Inner content shifts slightly more for that "label pulled by cursor" feel
  const innerX = useMotionValue(0);
  const innerY = useMotionValue(0);

  const springCfg = { stiffness: 200, damping: 18, mass: 0.4 };
  const sx = useSpring(x, springCfg);
  const sy = useSpring(y, springCfg);
  const six = useSpring(innerX, springCfg);
  const siy = useSpring(innerY, springCfg);

  const handleMove = (e) => {
    userOnMouseMove?.(e);
    if (!magnetic || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const rx = e.clientX - (rect.left + rect.width / 2);
    const ry = e.clientY - (rect.top + rect.height / 2);
    x.set(rx * 0.18);
    y.set(ry * 0.35);
    innerX.set(rx * 0.08);
    innerY.set(ry * 0.18);
  };

  const handleLeave = (e) => {
    userOnMouseLeave?.(e);
    x.set(0);
    y.set(0);
    innerX.set(0);
    innerY.set(0);
  };

  const MotionTag = useMemo(() => {
    if (typeof Component === "string" && motion[Component]) {
      return motion[Component];
    }
    // For functional components (e.g. Next/Link), wrap with motion.create
    return motion.create(Component);
  }, [Component]);

  return (
    <MotionTag
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "group/btn relative inline-flex items-center justify-center overflow-hidden rounded-full border",
        "px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em]",
        "transition-[box-shadow,border-color,color,background-color] duration-500",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-evergreen",
        "disabled:opacity-50 disabled:pointer-events-none",
        "will-change-transform",
        v.base,
        className,
      )}
      {...props}
    >
      {/* Sliding fill — vertical sweep from bottom */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 origin-bottom scale-y-0 group-hover/btn:scale-y-100",
          v.fill,
        )}
        style={{ transition: `transform 650ms ${EASE}` }}
      />

      {/* Diagonal shine sweep */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 -translate-x-[120%] opacity-0",
          "group-hover/btn:translate-x-[120%] group-hover/btn:opacity-100",
          "transition-all duration-[1100ms] ease-out",
          "bg-gradient-to-r from-transparent to-transparent",
          v.shine,
        )}
      />

      {/* Magnetic inner — both children stacked for clean text-flip */}
      <motion.span
        style={{ x: six, y: siy }}
        className="relative z-10 inline-flex items-center gap-2.5"
      >
        {/* TEXT FLIP — base slides up out, hover text slides up in */}
        <span
          className="relative inline-block overflow-hidden leading-none"
          style={{ height: "1em", paddingBottom: "0.04em" }}
        >
          <span
            className="block group-hover/btn:-translate-y-full"
            style={{ transition: `transform 650ms ${EASE}` }}
          >
            {children}
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "absolute inset-0 block translate-y-full group-hover/btn:translate-y-0",
              v.hoverText,
            )}
            style={{ transition: `transform 650ms ${EASE}` }}
          >
            {children}
          </span>
        </span>

        {showArrow && (
          <span
            aria-hidden="true"
            className="relative inline-block h-3 w-3.5 overflow-hidden leading-none"
          >
            <span
              className="absolute inset-0 flex items-center justify-center group-hover/btn:-translate-y-full"
              style={{ transition: `transform 650ms ${EASE}` }}
            >
              →
            </span>
            <span
              className={cn(
                "absolute inset-0 flex items-center justify-center translate-y-full group-hover/btn:translate-y-0",
                v.hoverText,
              )}
              style={{ transition: `transform 650ms ${EASE}` }}
            >
              →
            </span>
          </span>
        )}
      </motion.span>
    </MotionTag>
  );
}
