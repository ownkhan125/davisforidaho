import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { DonateSections } from "./client";

export const metadata = {
  title: "Donate — Davis for Idaho",
  description:
    "Every dollar funds voter outreach, materials, and events across the Fourth Judicial District.",
};

export default function DonatePage() {
  return (
    <main>
      <PageHero
        eyebrow="Stand for the bench"
        title="Fund a fair courtroom."
        subtitle="Donations to Davis For Idaho fund voter outreach, materials, events, and the staff who keep this campaign on the road. Contributions are not tax-deductible."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/volunteer" variant="primary">
            Volunteer Instead
          </Button>
          <Button href="/about" variant="ghost">
            About Marcus
          </Button>
        </div>
      </PageHero>
      <DonateSections />
    </main>
  );
}
