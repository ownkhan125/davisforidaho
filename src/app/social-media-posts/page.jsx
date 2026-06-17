import { PageHero } from "@/components/ui/PageHero";
import { SOCIAL_POSTS, FEED_POSTS, STORY_POSTS } from "@/data/socialPosts";
import { Gallery } from "./client-gallery";
import { PageCta } from "@/sections/PageCta";

export const metadata = {
  title: "Social Media Posts — Davis for Idaho",
  description:
    "A curated cinematic library of campaign social creatives — feed posts and stories from the Davis for Idaho judicial campaign.",
};

export default function SocialMediaPostsPage() {
  return (
    <main>
      <PageHero
        eyebrow="The campaign library"
        title="Social media posts."
        subtitle="A premium collection of feed posts and stories from the Davis for Idaho campaign — every creative individually art-directed in the Fraunces typography and parchment-and-evergreen palette of the campaign."
      />

      <Gallery
        posts={SOCIAL_POSTS}
        feedCount={FEED_POSTS.length}
        storyCount={STORY_POSTS.length}
      />

      <PageCta
        eyebrow="Want to share?"
        title="Every share moves the campaign forward."
        subtitle="Carry the campaign into your timeline. Join the volunteers and donors making the case for the bench."
        primary={{ label: "Volunteer", href: "/volunteer" }}
        secondary={{ label: "Donate", href: "/donate" }}
      />
    </main>
  );
}
