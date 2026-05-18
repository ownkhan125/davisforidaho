"use client";

import { cn } from "@/utils/cn";

/**
 * Crisp SVG arrow icon — replaces Unicode glyphs (→, ↗) which render
 * unevenly across fonts. `currentColor` so it inherits parent text color.
 */
export function ArrowIcon({
  dir = "right",
  className,
  strokeWidth = 1.5,
  ...props
}) {
  const paths = {
    right: (
      <>
        <line x1="2.5" y1="8" x2="13" y2="8" />
        <polyline points="8.5,3.5 13,8 8.5,12.5" />
      </>
    ),
    "up-right": (
      <>
        <line x1="4.5" y1="11.5" x2="11.5" y2="4.5" />
        <polyline points="5.5,4.5 11.5,4.5 11.5,10.5" />
      </>
    ),
    down: (
      <>
        <line x1="8" y1="2.5" x2="8" y2="13" />
        <polyline points="3.5,8.5 8,13 12.5,8.5" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("inline-block", className)}
      {...props}
    >
      {paths[dir] || paths.right}
    </svg>
  );
}
