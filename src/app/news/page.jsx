import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { NEWS } from "@/data/news";
import { NewsList } from "./client-list";
import { PageCta } from "@/sections/PageCta";

export const metadata = {
  title: "News — Davis for Idaho",
  description:
    "Notes from the trail. Explainers, op-eds, and field reports from the Davis For Idaho campaign.",
};

export default function NewsPage() {
  const [featured, ...rest] = NEWS;
  return (
    <main>
      <PageHero
        eyebrow="From the trail"
        title="Notes & news."
        subtitle="Explainers about the bench, op-eds on the law, and field reports from the road. Plain language, always."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/volunteer" variant="primary">
            Volunteer
          </Button>
          <Button href="/contact" variant="ghost">
            Submit a Tip
          </Button>
        </div>
      </PageHero>

      <NewsList featured={featured} rest={rest} />

      <PageCta
        eyebrow="Stay in the loop"
        title="Get the next dispatch."
        subtitle="Short, plain, no spin. About one email a week."
        primary={{ label: "Contact Us", href: "/contact" }}
        secondary={{ label: "Volunteer", href: "/volunteer" }}
      />
    </main>
  );
}
