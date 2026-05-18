import { notFound } from "next/navigation";
import { NEWS, getNewsBySlug, getRelatedNews } from "@/data/news";
import { NewsDetailClient } from "./client-detail";

export function generateStaticParams() {
  return NEWS.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getNewsBySlug(slug);
  if (!post) return { title: "Article not found" };
  return {
    title: `${post.title} — Davis for Idaho`,
    description: post.excerpt,
  };
}

export default async function NewsDetailPage({ params }) {
  const { slug } = await params;
  const post = getNewsBySlug(slug);
  if (!post) notFound();
  const related = getRelatedNews(slug, 3);
  return <NewsDetailClient post={post} related={related} />;
}
