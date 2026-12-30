import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { renderMarkdown } from "../../../lib/markdown";
import { firstSentence, formatDate, getPost, listPosts } from "../../../lib/posts";

type Props = { params: Promise<{ slug: string }> };

// YOUR TURN start article-metadata
// Chapter 3.8. Return the post's title and its first sentence as the description.
export async function generateMetadata({ params }: Props, parent?: ResolvingMetadata): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const description = firstSentence(post.body);
  // This openGraph block replaces the layout's whole block, card image included. So pass the image on.
  const images = parent ? ((await parent).openGraph?.images ?? []) : [];
  return {
    title: post.title,
    description,
    // Without this block the article would keep the site's og:title from the layout.
    openGraph: {
      type: "article",
      title: post.title,
      description,
      url: `/blog/${slug}`,
      images,
    },
  };
}
// YOUR TURN end article-metadata

// YOUR TURN start article
// Chapter 3.7. Build the article page. generateStaticParams must use the same list as the index.
// An address that is not in the list answers 404. Nothing is built on demand.
export const dynamicParams = false;

export function generateStaticParams() {
  return listPosts().map((post) => ({ slug: post.slug }));
}

export default async function Article({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  return (
    <main>
      <article>
        <h1>{post.title}</h1>
        <p className="meta">{formatDate(post.date)}</p>
        <div className="article-body" dangerouslySetInnerHTML={{ __html: renderMarkdown(post.body) }} />
      </article>
    </main>
  );
}
// YOUR TURN end article
