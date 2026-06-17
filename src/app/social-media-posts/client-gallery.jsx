"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { RevealSection } from "@/components/ui/RevealSection";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { fadeUpAfter, EASE } from "@/animations/motion";
import { cn } from "@/utils/cn";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "feed", label: "Feed · 1:1" },
  { key: "story", label: "Story · 9:16" },
];

export function Gallery({ posts, feedCount, storyCount }) {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      if (filter !== "all" && p.format !== filter) return false;
      if (!q) return true;
      const hay = [
        p.title,
        p.caption,
        p.slug,
        p.format,
        ...(p.tags || []),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [posts, filter, query]);

  return (
    <RevealSection
      className="bg-parchment"
      innerClassName="mx-auto max-w-7xl px-5 sm:px-8 pt-6 pb-28 sm:pb-36"
    >
      {/* Toolbar */}
      <motion.div
        variants={fadeUpAfter(0.45)}
        className="flex flex-col gap-6 border-y border-border-soft py-6 md:flex-row md:items-center md:justify-between"
      >
        <div className="flex items-center gap-6 sm:gap-8">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-[0.3em] text-ink-faint">
              Format
            </span>
            <div className="mt-2 flex items-center gap-1 rounded-full border border-border bg-bg p-1">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={cn(
                    "relative inline-flex items-center rounded-full px-3 sm:px-4 py-1.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] transition-colors duration-300",
                    filter === f.key
                      ? "bg-evergreen text-bg"
                      : "text-ink-soft hover:text-evergreen"
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="hidden sm:flex flex-col">
            <span className="text-[10px] uppercase tracking-[0.3em] text-ink-faint">
              Library
            </span>
            <div className="mt-2 inline-flex items-center gap-4 text-sm text-ink-soft">
              <span>
                <span className="font-display text-base text-evergreen">{feedCount}</span>{" "}
                <span className="text-[10px] uppercase tracking-[0.22em] text-ink-muted ml-1">Feed</span>
              </span>
              <span className="h-3 w-px bg-border-strong" />
              <span>
                <span className="font-display text-base text-evergreen">{storyCount}</span>{" "}
                <span className="text-[10px] uppercase tracking-[0.22em] text-ink-muted ml-1">Story</span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col w-full md:max-w-xs">
          <span className="text-[10px] uppercase tracking-[0.3em] text-ink-faint">
            Search
          </span>
          <div className="mt-2 relative">
            <input
              type="search"
              placeholder="Search by title, tag, or slug…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-full border border-border bg-bg pl-4 pr-10 py-2.5 text-sm text-ink placeholder:text-ink-faint outline-none transition-colors focus:border-evergreen"
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            >
              <circle cx="9" cy="9" r="6" />
              <path d="M14 14l4 4" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </motion.div>

      {/* Grid */}
      <motion.div
        variants={fadeUpAfter(0.6)}
        className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 lg:gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => (
            <PostCard key={p.slug} post={p} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-16 border border-border-soft bg-bg-deep px-8 py-16 text-center"
        >
          <Eyebrow>No results</Eyebrow>
          <p className="mt-4 font-display text-3xl text-ink-soft">Nothing matches that.</p>
          <p className="mt-3 text-sm text-ink-muted">
            Try a different keyword or clear the format filter.
          </p>
        </motion.div>
      )}
    </RevealSection>
  );
}

function PostCard({ post, index }) {
  const isFeed = post.format === "feed";
  const aspect = isFeed ? "aspect-square" : "aspect-[9/16]";
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.55, ease: EASE, delay: Math.min(index * 0.04, 0.4) }}
      className="group relative"
    >
      <Link
        href={`/social-media-posts/${post.slug}`}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-evergreen focus-visible:ring-offset-4 focus-visible:ring-offset-bg"
      >
        <div
          className={cn(
            "relative overflow-hidden border border-border-soft bg-bg shadow-soft transition-all duration-500 group-hover:shadow-card group-hover:border-evergreen/40",
            aspect
          )}
        >
          {/* Iframe preview at native aspect — page is sized to fill the iframe */}
          <iframe
            src={`/social-media-posts/${post.slug}.html`}
            title={`${post.title} preview`}
            scrolling="no"
            className="pointer-events-none absolute inset-0 h-full w-full border-0"
          />
          {/* hover veil */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          {/* meta overlay on hover */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-bg opacity-0 transition-all duration-500 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0">
            <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em]">
              <span className="h-px w-5 bg-rust-soft" />
              View creative
            </span>
            <span className="font-display text-xs uppercase tracking-[0.22em]">
              {post.aspect}
            </span>
          </div>
          {/* corner ticks */}
          <span className="pointer-events-none absolute left-3 top-3 h-3 w-px bg-ink/25 transition-colors group-hover:bg-bg/80" />
          <span className="pointer-events-none absolute left-3 top-3 h-px w-3 bg-ink/25 transition-colors group-hover:bg-bg/80" />
          <span className="pointer-events-none absolute right-3 bottom-3 h-3 w-px bg-ink/25 transition-colors group-hover:bg-bg/80" />
          <span className="pointer-events-none absolute right-3 bottom-3 h-px w-3 bg-ink/25 transition-colors group-hover:bg-bg/80" />
        </div>

        <div className="mt-4 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-ink-muted">
              <span className="text-rust">·</span>
              <span>
                {post.slug.replace("-", " ")}
              </span>
            </div>
            <h3 className="mt-1.5 font-display text-xl leading-tight text-ink truncate">
              {post.title}
              <span className="text-rust">.</span>
            </h3>
          </div>
          <span
            className={cn(
              "shrink-0 inline-flex items-center justify-center rounded-full border border-border-strong px-3 py-1 text-[10px] uppercase tracking-[0.22em] font-medium",
              isFeed ? "text-evergreen" : "text-rust"
            )}
          >
            {isFeed ? "Feed" : "Story"}
          </span>
        </div>
        <p className="mt-2 line-clamp-2 text-sm text-ink-muted">
          {post.caption}
        </p>
      </Link>
    </motion.article>
  );
}
