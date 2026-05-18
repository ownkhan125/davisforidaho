import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { RevealSection } from "@/components/ui/RevealSection";
import { RevealText } from "@/components/ui/RevealText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { CAREER } from "@/data/timeline";
import { ClientAboutSections } from "./client-sections";

export const metadata = {
  title: "About Marcus Davis — Davis for Idaho",
  description:
    "Federal and state prosecutor, Marine Corps veteran, and Idaho-licensed attorney since 2014. Meet the candidate.",
};

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="The candidate"
        title="About Marcus Davis."
        subtitle="Federal and state prosecutor. Marine Corps veteran. Husband and father. Idaho-licensed attorney since 2014 — running for the Fourth Judicial District bench on qualifications and temperament."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/volunteer" variant="primary">
            Join the Campaign
          </Button>
          <Button href="/events" variant="ghost">
            Upcoming Events
          </Button>
        </div>
      </PageHero>

      <ClientAboutSections career={CAREER} />
    </main>
  );
}
