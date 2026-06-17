import { notFound } from "next/navigation";
import { SOCIAL_POSTS, getPostBySlug, getAdjacent } from "@/data/socialPosts";
import { PostView } from "./client-view";

export function generateStaticParams() {
  return SOCIAL_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: "Creative not found · Davis for Idaho" };
  }
  return {
    title: `${post.title} · Social Media · Davis for Idaho`,
    description: post.caption,
  };
}

export default async function SocialPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const { prev, next } = getAdjacent(slug);

  return <PostView post={post} prev={prev} next={next} />;
}
