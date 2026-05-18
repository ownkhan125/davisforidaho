import { notFound } from "next/navigation";
import { EVENTS, getEventBySlug, getRelatedEvents } from "@/data/events";
import { EventDetailClient } from "./client-detail";

export function generateStaticParams() {
  return EVENTS.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) return { title: "Event not found" };
  return {
    title: `${event.title} — Davis for Idaho`,
    description: event.excerpt,
  };
}

export default async function EventDetailPage({ params }) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) notFound();
  const related = getRelatedEvents(slug, 3);

  return <EventDetailClient event={event} related={related} />;
}
