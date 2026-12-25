import type { Metadata } from "next";
import { PostArchive } from "../../components/PostArchive";
import { formatShortDate, getPosts } from "../../lib/posts";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Field notes on open source, machine learning tooling, edge inference, and systems engineering.",
  alternates: { canonical: "/posts/" },
};

export default function PostsPage() {
  const posts = getPosts().map((post) => ({
    slug: post.slug,
    title: post.title,
    summary: post.summary,
    dateLabel: formatShortDate(post.date),
    readingTime: post.readingTime,
  }));

  return (
    <main className="wrap archive">
      <p className="kicker">WRITING · {posts.length} POSTS</p>
      <h1>Notes &amp; projects.</h1>
      <p className="lede">
        Things I’ve learned while contributing to open source, working with machine learning, and
        finding my way into inference.
      </p>
      <PostArchive posts={posts} />
    </main>
  );
}
