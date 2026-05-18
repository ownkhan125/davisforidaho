import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { FAQ_ITEMS } from "@/data/faq";
import { FaqList } from "./client";

export const metadata = {
  title: "FAQ — Davis for Idaho",
  description:
    "Everything you need to know about Marcus Davis, the Fourth Judicial District, and the May 19, 2026 election.",
};

export default function FaqPage() {
  return (
    <main>
      <PageHero
        eyebrow="Frequently asked"
        title="Everything you need to know."
        subtitle="About the race, the district, and how to get involved before May 19, 2026."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/ask" variant="primary">
            Ask a New Question
          </Button>
          <Button href="/volunteer" variant="ghost">
            Volunteer
          </Button>
        </div>
      </PageHero>
      <FaqList items={FAQ_ITEMS} />
    </main>
  );
}
