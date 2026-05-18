"use client";

import { RevealSection } from "@/components/ui/RevealSection";
import { NewsCard } from "@/components/NewsCard";

export function NewsList({ featured, rest }) {
  return (
    <>
      {featured && (
        <RevealSection
          className="bg-parchment"
          innerClassName="mx-auto max-w-7xl px-5 sm:px-8 pt-24 pb-12 sm:pt-32 sm:pb-16"
        >
          <NewsCard post={featured} variant="featured" />
        </RevealSection>
      )}
      <RevealSection
        className="bg-parchment"
        innerClassName="mx-auto max-w-7xl px-5 sm:px-8 pb-24 sm:pb-32"
      >
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-16">
          {rest.map((p, i) => (
            <NewsCard key={p.slug} post={p} index={i} />
          ))}
        </div>
      </RevealSection>
    </>
  );
}
