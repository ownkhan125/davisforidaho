"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";

const MotionImage = motion.create(Image);
import { RevealSection } from "@/components/ui/RevealSection";
import { RevealText } from "@/components/ui/RevealText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Breadcrumb } from "@/components/Breadcrumb";
import { NewsCard } from "@/components/NewsCard";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { fadeUpAfter, scaleIn } from "@/animations/motion";

export function NewsDetailClient({ post, related }) {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 600], [0, 100]);

  return (
    <main>
      {/* === HEADER === */}
      <RevealSection
        className="bg-parchment"
        innerClassName="mx-auto max-w-4xl px-5 sm:px-8 pt-36 pb-12 sm:pt-44"
      >
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "News", href: "/news" },
            { label: post.title },
          ]}
        />

        <motion.div
          variants={fadeUpAfter(0.35)}
          className="mt-8 flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-ink-faint"
        >
          <span className="text-rust">{post.category}</span>
          <span className="h-px w-6 bg-border-strong" />
          <span>{post.date}</span>
          <span>· {post.readTime}</span>
        </motion.div>

        <h1 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
          <RevealText>{post.title}</RevealText>
        </h1>

        <motion.p
          variants={fadeUpAfter(0.7)}
          className="mt-6 max-w-2xl text-balance text-lg leading-relaxed text-ink-soft sm:text-xl"
        >
          {post.excerpt}
        </motion.p>
      </RevealSection>

      {/* === FEATURED IMAGE === */}
      <section className="bg-parchment">
        <div className="mx-auto max-w-6xl overflow-hidden px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[16/9] w-full overflow-hidden"
          >
            <MotionImage
              style={{ y: heroY }}
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1200px"
              className="object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* === BODY === */}
      <RevealSection
        className="bg-parchment"
        innerClassName="mx-auto max-w-3xl px-5 sm:px-8 py-20 sm:py-28"
      >
        <article className="space-y-6">
          {post.body.map((para, i) => (
            <motion.p
              key={i}
              variants={fadeUpAfter(0.45 + i * 0.07)}
              className="text-lg leading-relaxed text-ink-soft sm:text-xl"
            >
              {para}
            </motion.p>
          ))}
        </article>

        <motion.div
          variants={fadeUpAfter(0.7)}
          className="mt-16 flex items-center justify-between border-t border-border pt-8"
        >
          <Link
            href="/news"
            className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-evergreen hover:text-rust transition-colors"
          >
            <ArrowIcon dir="right" strokeWidth={1.4} className="h-3 w-3 rotate-180 transition-transform duration-500 group-hover:-translate-x-1" />
            All news
          </Link>
          <Link
            href="/volunteer"
            className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-evergreen hover:text-rust transition-colors"
          >
            Join the Campaign
            <ArrowIcon dir="right" strokeWidth={1.4} className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </RevealSection>

      {/* === RELATED === */}
      {related.length > 0 && (
        <RevealSection
          className="bg-bg-deep"
          innerClassName="mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32"
        >
          <Eyebrow>Keep reading</Eyebrow>
          <h2 className="mt-5 font-display text-3xl leading-[1.05] text-ink sm:text-4xl lg:text-5xl">
            <RevealText>More from the trail.</RevealText>
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <NewsCard key={p.slug} post={p} index={i} />
            ))}
          </div>
        </RevealSection>
      )}
    </main>
  );
}
