"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { fadeUpAfter } from "@/animations/motion";
import { cn } from "@/utils/cn";

export function NewsCard({ post, index = 0, variant = "default", className }) {
  const delay = 0.5 + index * 0.08;
  const isFeatured = variant === "featured";

  return (
    <motion.article
      variants={fadeUpAfter(delay)}
      className={cn("group", className)}
    >
      <Link href={`/news/${post.slug}`} className="block">
        <div
          className={cn(
            "relative overflow-hidden border border-border bg-evergreen",
            isFeatured ? "aspect-[16/9]" : "aspect-[4/3]",
          )}
        >
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes={
              isFeatured
                ? "(max-width: 1024px) 100vw, 1200px"
                : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            }
            className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-evergreen/55 to-transparent" />
        </div>
        <div className="mt-5">
          <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-ink-faint">
            <span className="text-rust">{post.category}</span>
            <span className="h-px w-4 bg-border-strong" />
            <span>{post.date}</span>
            <span className="hidden text-ink-faint/60 sm:inline">· {post.readTime}</span>
          </div>
          <h3
            className={cn(
              "mt-3 font-display leading-tight text-ink transition-colors duration-300 group-hover:text-evergreen",
              isFeatured ? "text-2xl sm:text-3xl lg:text-4xl" : "text-xl sm:text-2xl",
            )}
          >
            {post.title}
          </h3>
          <p className="mt-3 line-clamp-2 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            {post.excerpt}
          </p>
          <div className="mt-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-evergreen">
            Read story
            <ArrowIcon dir="right" strokeWidth={1.4} className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-1" />
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
