import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { VolunteerSections } from "./client";

export const metadata = {
  title: "Volunteer — Davis for Idaho",
  description:
    "Knock doors, make calls, host a coffee, or run logistics. Six ways to help elect Marcus Davis on May 19, 2026.",
};

export default function VolunteerPage() {
  return (
    <main>
      <PageHero
        eyebrow="Get involved"
        title="Six weeks. One district."
        subtitle="The bench gets earned door to door. Pick the way that fits — every hour matters between now and May 19."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/events" variant="primary">
            See Events
          </Button>
          <Button href="/donate" variant="ghost">
            Donate
          </Button>
        </div>
      </PageHero>
      <VolunteerSections />
    </main>
  );
}
