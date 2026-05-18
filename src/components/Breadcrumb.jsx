"use client";

import Link from "next/link";
import { cn } from "@/utils/cn";

export function Breadcrumb({ items, className }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        "flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-ink-faint",
        className,
      )}
    >
      {items.map((it, i) => {
        const last = i === items.length - 1;
        return (
          <span key={i} className="flex items-center gap-2">
            {it.href && !last ? (
              <Link href={it.href} className="hover:text-evergreen transition-colors">
                {it.label}
              </Link>
            ) : (
              <span className={last ? "text-evergreen" : ""}>{it.label}</span>
            )}
            {!last && <span className="text-ink-faint/50">/</span>}
          </span>
        );
      })}
    </nav>
  );
}
