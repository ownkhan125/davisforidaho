import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { AskForm } from "./client";

export const metadata = {
  title: "Ask Davis — Davis for Idaho",
  description:
    "Got a question about the bench, the Constitution, the district, or the record? Ask Marcus directly.",
};

export default function AskPage() {
  return (
    <main>
      <PageHero
        eyebrow="Direct line"
        title="Ask Marcus."
        subtitle="No filters. No talking points. If it's a fair question, you'll get a fair answer — usually in plain language and within a week."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/faq" variant="primary">
            Read the FAQ First
          </Button>
          <Button href="/contact" variant="ghost">
            General Contact
          </Button>
        </div>
      </PageHero>
      <AskForm />
    </main>
  );
}
