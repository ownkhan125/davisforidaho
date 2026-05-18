"use client";

import { RevealSection } from "@/components/ui/RevealSection";
import { EventCard } from "@/components/EventCard";

export function EventsList({ events }) {
  return (
    <RevealSection
      className="bg-parchment"
      innerClassName="mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32"
    >
      <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-16">
        {events.map((e, i) => (
          <EventCard key={e.slug} event={e} index={i} />
        ))}
      </div>
    </RevealSection>
  );
}
