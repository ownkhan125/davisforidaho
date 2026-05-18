"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { fadeUpAfter } from "@/animations/motion";
import { cn } from "@/utils/cn";

export function EventCard({ event, index = 0, className }) {
  const delay = 0.5 + index * 0.08;
  return (
    <motion.article
      variants={fadeUpAfter(delay)}
      className={cn("group", className)}
    >
      <Link
        href={`/events/${event.slug}`}
        className="block"
      >
        <div className="relative aspect-[4/3] overflow-hidden border border-border bg-evergreen">
          <Image
            src={event.image}
            alt={event.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-evergreen/65 via-evergreen/15 to-transparent" />
          <div className="absolute left-4 top-4 inline-flex items-center gap-2 bg-bg/95 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-ink">
            <span className="text-rust">●</span>
            {event.month} {event.day}
          </div>
          {event.tag && (
            <div className="absolute right-4 top-4 inline-flex items-center bg-evergreen px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-bg">
              {event.tag}
            </div>
          )}
        </div>
        <div className="mt-5 flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="text-[10px] uppercase tracking-[0.22em] text-ink-faint">
              {event.time} · {event.city}
            </div>
            <h3 className="mt-2 font-display text-xl leading-tight text-ink transition-colors duration-300 group-hover:text-evergreen sm:text-2xl">
              {event.title}
            </h3>
            <p className="mt-2 line-clamp-2 text-sm text-ink-muted">
              {event.excerpt}
            </p>
          </div>
          <span className="mt-1 inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-border text-ink-soft transition-all duration-500 group-hover:border-evergreen group-hover:bg-evergreen group-hover:text-bg">
            <ArrowIcon dir="up-right" strokeWidth={1.4} className="h-3.5 w-3.5" />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
