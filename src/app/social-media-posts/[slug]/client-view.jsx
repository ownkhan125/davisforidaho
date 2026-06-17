"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { RevealSection } from "@/components/ui/RevealSection";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { fadeUpAfter, EASE } from "@/animations/motion";
import { cn } from "@/utils/cn";

export function PostView({ post, prev, next }) {
  const [fullView, setFullView] = useState(false);
  const isFeed = post.format === "feed";

  return (
    <main>
      {/* Hero meta band */}
      <RevealSection
        className="bg-parchment"
        innerClassName="mx-auto max-w-7xl px-5 sm:px-8 pt-36 pb-10 sm:pt-44"
      >
        {/* Breadcrumbs / format chip */}
        <motion.div
          variants={fadeUpAfter(0.35)}
          className="flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-ink-muted">
            <Link href="/social-media-posts" className="hover:text-evergreen transition-colors">
              Library
            </Link>
            <span className="h-px w-4 bg-border-strong" />
            <span className="text-ink-faint">{post.slug.replace("-", " ")}</span>
          </div>
          <span
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] font-medium",
              isFeed
                ? "border-evergreen/30 text-evergreen"
                : "border-rust/40 text-rust"
            )}
          >
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                isFeed ? "bg-evergreen" : "bg-rust"
              )}
            />
            {isFeed ? "Feed · 1:1 · 1080×1080" : "Story · 9:16 · 1080×1920"}
          </span>
        </motion.div>

        <Eyebrow accent="rust" className="mt-8">
          {isFeed ? "Instagram feed creative" : "Instagram story creative"}
        </Eyebrow>

        <h1 className="mt-5 font-display text-5xl leading-[0.95] tracking-tight text-ink sm:text-6xl lg:text-7xl">
          {post.title}
          <span className="text-rust">.</span>
        </h1>

        <motion.p
          variants={fadeUpAfter(0.65)}
          className="mt-7 max-w-2xl text-balance text-base leading-relaxed text-ink-soft sm:text-lg"
        >
          {post.caption}
        </motion.p>

        <motion.div
          variants={fadeUpAfter(0.8)}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <Button onClick={() => setFullView(true)} variant="primary">
            Open Full View
          </Button>
          <Button href="/social-media-posts" variant="ghost">
            Back to Library
          </Button>
        </motion.div>
      </RevealSection>

      {/* The creative */}
      <RevealSection
        className="bg-bg-deep"
        innerClassName="mx-auto max-w-7xl px-5 sm:px-8 py-20 sm:py-28"
      >
        <motion.div
          variants={fadeUpAfter(0.45)}
          className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-14"
        >
          {/* Creative preview */}
          <div className={cn("md:col-span-8", !isFeed && "md:col-span-7")}>
            <button
              type="button"
              onClick={() => setFullView(true)}
              aria-label="Open full view"
              className="group relative block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-evergreen focus-visible:ring-offset-4 focus-visible:ring-offset-bg-deep"
            >
              <div
                className={cn(
                  "relative mx-auto w-full overflow-hidden border border-border bg-bg shadow-card transition-shadow duration-500 group-hover:shadow-[0_24px_60px_-22px_rgba(20,32,26,0.35)]",
                  isFeed ? "aspect-square max-w-[720px]" : "aspect-[9/16] max-w-[460px]"
                )}
              >
                <iframe
                  src={`/social-media-posts/${post.slug}.html`}
                  title={post.title}
                  scrolling="no"
                  className="pointer-events-none absolute inset-0 h-full w-full border-0"
                />
                {/* expand cursor / corner indicator */}
                <span className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink/80 text-bg backdrop-blur-sm opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M2 6V2h4M14 6V2h-4M2 10v4h4M14 10v4h-4" strokeLinecap="round" />
                  </svg>
                </span>
              </div>
            </button>
            <p className="mt-5 text-center text-[10px] uppercase tracking-[0.3em] text-ink-faint">
              Click the creative to enter full view
            </p>
          </div>

          {/* Sidebar metadata */}
          <aside className={cn("md:col-span-4", !isFeed && "md:col-span-5")}>
            <div className="border-y border-border">
              {[
                ["Format", isFeed ? "Instagram Feed" : "Instagram Story"],
                ["Aspect Ratio", post.aspect],
                ["Dimensions", `${post.width} × ${post.height}`],
                ["Slug", post.slug],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-center justify-between gap-6 border-b border-border-soft px-1 py-4 last:border-b-0"
                >
                  <span className="text-[10px] uppercase tracking-[0.28em] text-ink-muted">
                    {k}
                  </span>
                  <span className="font-display text-base text-ink">{v}</span>
                </div>
              ))}
            </div>

            {/* Tags */}
            {post.tags?.length > 0 && (
              <div className="mt-8">
                <span className="text-[10px] uppercase tracking-[0.28em] text-ink-faint">
                  Tagged
                </span>
                <div className="mt-4 flex flex-wrap gap-2">
                  {post.tags.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center rounded-full border border-border bg-bg px-3 py-1 text-xs text-ink-soft"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* About this campaign */}
            <div className="mt-10 border-t border-border-soft pt-8">
              <span className="text-[10px] uppercase tracking-[0.28em] text-ink-faint">
                From the campaign
              </span>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                Part of the Davis for Idaho judicial campaign — a library of
                cinematic social creatives leading up to the May 19, 2026
                Fourth Judicial District election.
              </p>
            </div>
          </aside>
        </motion.div>
      </RevealSection>

      {/* Prev / Next nav */}
      <RevealSection
        className="bg-parchment"
        innerClassName="mx-auto max-w-7xl px-5 sm:px-8 py-20 sm:py-28"
      >
        <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-2">
          <NavCard direction="prev" post={prev} />
          <NavCard direction="next" post={next} />
        </div>
      </RevealSection>

      {/* Full view overlay */}
      <AnimatePresence>
        {fullView && <FullViewModal post={post} onClose={() => setFullView(false)} />}
      </AnimatePresence>
    </main>
  );
}

function NavCard({ direction, post }) {
  if (!post) return <div className="bg-parchment p-10" />;
  const isPrev = direction === "prev";
  return (
    <Link
      href={`/social-media-posts/${post.slug}`}
      className="group relative flex flex-col gap-6 bg-bg p-8 sm:p-10 transition-colors duration-500 hover:bg-bg-deep"
    >
      <div
        className={cn(
          "flex items-center gap-4 text-[10px] uppercase tracking-[0.28em] text-ink-muted",
          isPrev ? "justify-start" : "justify-end"
        )}
      >
        {isPrev && <ArrowIcon dir="right" strokeWidth={1.4} className="h-3.5 w-3.5 rotate-180 transition-transform duration-500 group-hover:-translate-x-1" />}
        <span>{isPrev ? "Previous" : "Next"}</span>
        {!isPrev && <ArrowIcon dir="right" strokeWidth={1.4} className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />}
      </div>
      <div className={cn("flex items-center gap-6", !isPrev && "flex-row-reverse text-right")}>
        <div
          className={cn(
            "shrink-0 overflow-hidden border border-border bg-bg",
            post.format === "feed" ? "aspect-square w-24" : "aspect-[9/16] w-16"
          )}
        >
          <iframe
            src={`/social-media-posts/${post.slug}.html`}
            title=""
            scrolling="no"
            className="pointer-events-none h-full w-full border-0"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[10px] uppercase tracking-[0.28em] text-rust">
            {post.slug.replace("-", " ")}
          </div>
          <h3 className="mt-2 font-display text-2xl leading-tight text-ink truncate">
            {post.title}
            <span className="text-rust">.</span>
          </h3>
          <p className="mt-2 line-clamp-2 text-sm text-ink-muted">{post.caption}</p>
        </div>
      </div>
    </Link>
  );
}

function FullViewModal({ post, onClose }) {
  const isFeed = post.format === "feed";
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/90 backdrop-blur-sm p-6 sm:p-10"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Full view of ${post.title}`}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close full view"
        className="absolute right-5 top-5 sm:right-8 sm:top-8 inline-flex h-11 w-11 items-center justify-center rounded-full border border-bg/30 bg-ink/40 text-bg backdrop-blur-md transition-colors hover:bg-bg hover:text-ink"
      >
        <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M4 4l12 12M16 4L4 16" strokeLinecap="round" />
        </svg>
      </button>

      <div
        className="absolute left-5 top-5 sm:left-8 sm:top-8 flex flex-col text-bg"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-bg/60">
          {post.slug.replace("-", " ")} · {post.aspect}
        </span>
        <span className="mt-1 font-display text-lg text-bg">
          {post.title}<span className="text-rust-soft">.</span>
        </span>
      </div>

      <motion.div
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.96, opacity: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        className={cn(
          // Aspect-preserving container that fits within viewport using min()
          "relative shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)] bg-bg",
          isFeed
            ? "aspect-square w-[min(90vw,90vh)] max-w-[1080px] max-h-[1080px]"
            : "aspect-[9/16] h-[88vh] max-h-[1920px]"
        )}
      >
        <iframe
          src={`/social-media-posts/${post.slug}.html`}
          title={`${post.title} — full view`}
          scrolling="no"
          className="absolute inset-0 h-full w-full border-0"
        />
      </motion.div>
    </motion.div>
  );
}
