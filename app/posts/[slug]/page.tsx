import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ReadingEnhancements } from "../../../components/ReadingEnhancements";
import { formatLongDate, getPost, getPosts } from "../../../lib/posts";
import { SITE } from "../../../lib/site";

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  const description = post.description || post.summary;
  const url = `${SITE.url}/posts/${post.slug}/`;

  return {
    title: post.title,
    description,
    alternates: { canonical: `/posts/${post.slug}/` },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description,
      publishedTime: post.date,
      authors: [SITE.name],
    },
    twitter: {
      card: "summary",
      title: post.title,
      description,
      creator: "@g_aryan16",
    },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const posts = getPosts();
  const index = posts.findIndex((entry) => entry.slug === slug);
  if (index === -1) notFound();

  const post = posts[index];
  const newerPost = index > 0 ? posts[index - 1] : null;
  const olderPost = index < posts.length - 1 ? posts[index + 1] : null;
  const tocItems = post.headings.filter((heading) => heading.level === 2);

  return (
    <>
      <ReadingEnhancements />
      <main className="article post-page">
        <Link className="back-link" href="/posts/">
          ← All writing
        </Link>

        <header className="post-header">
          <div className="post-meta">
            <span>FIELD NOTES</span>
            <i aria-hidden="true" />
            <time dateTime={post.date}>{formatLongDate(post.date)}</time>
            <i aria-hidden="true" />
            <span>{post.readingTime} MIN READ</span>
          </div>
          <h1>{post.title}</h1>
          {post.summary && <p className="post-summary">{post.summary}</p>}
        </header>

        {tocItems.length >= 2 && (
          <nav className="toc" aria-label="On this page">
            <span className="toc-title">ON THIS PAGE</span>
            <ol>
              {tocItems.map((heading) => (
                <li key={heading.id}>
                  <a href={`#${heading.id}`}>{heading.text}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <article className="article-content" dangerouslySetInnerHTML={{ __html: post.html }} />

        {(olderPost || newerPost) && (
          <nav className="post-pager" aria-label="More posts">
            {olderPost ? (
              <Link className="pager-link pager-prev" href={`/posts/${olderPost.slug}/`}>
                <span>← PREVIOUS</span>
                <strong>{olderPost.title}</strong>
              </Link>
            ) : (
              <div />
            )}
            {newerPost ? (
              <Link className="pager-link pager-next" href={`/posts/${newerPost.slug}/`}>
                <span>NEXT →</span>
                <strong>{newerPost.title}</strong>
              </Link>
            ) : (
              <div />
            )}
          </nav>
        )}

        <Link className="back-link post-end-link" href="/posts/">
          ← All writing
        </Link>
      </main>
    </>
  );
}
