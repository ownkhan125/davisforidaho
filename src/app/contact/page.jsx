import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { ContactSections } from "./client";

export const metadata = {
  title: "Contact — Davis for Idaho",
  description:
    "Four ways to reach the campaign — plus a quick form to write to Marcus directly.",
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Get in touch"
        title="Write to Marcus."
        subtitle="Every door to the campaign. Pick the one that fits — we'll get back to you within two business days."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/ask" variant="primary">
            Ask Marcus
          </Button>
          <Button href="/volunteer" variant="ghost">
            Volunteer
          </Button>
        </div>
      </PageHero>
      <ContactSections />
    </main>
  );
}
