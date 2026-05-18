import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { EVENTS } from "@/data/events";
import { EventsList } from "./client-list";
import { PageCta } from "@/sections/PageCta";

export const metadata = {
  title: "Events — Davis for Idaho",
  description:
    "Town halls, coffee meet-ups, and canvass weekends across the Fourth Judicial District on the road to May 19, 2026.",
};

export default function EventsPage() {
  return (
    <main>
      <PageHero
        eyebrow="The docket"
        title="On the road to May 19."
        subtitle="Every stop on the circuit — town halls, coffees, canvass weekends, and fireside conversations across Ada, Boise, Elmore, and Valley counties."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/volunteer" variant="primary">
            Volunteer at an Event
          </Button>
          <Button href="/contact" variant="ghost">
            Host an Event
          </Button>
        </div>
      </PageHero>

      <EventsList events={EVENTS} />

      <PageCta
        eyebrow="Can't make it?"
        title="There's still a way in."
        subtitle="Knock doors. Make calls. Chip in $5. Every action counts before May 19."
        primary={{ label: "Volunteer", href: "/volunteer" }}
        secondary={{ label: "Donate", href: "/donate" }}
      />
    </main>
  );
}
