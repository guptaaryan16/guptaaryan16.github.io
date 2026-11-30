import { notFound } from "next/navigation";
import { getPost, getPosts } from "../../../lib/posts";

export function generateStaticParams() { return getPosts().map((post) => ({ slug: post.slug })); }

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const words = post.html.replace(/<[^>]*>/g, " ").trim().split(/\s+/).filter(Boolean).length;
  const readingTime = Math.max(1, Math.ceil(words / 220));
  return <main className="article post-page">
    <a className="back-link" href="/posts/">← All writing</a>
    <header className="post-header">
      <div className="post-meta"><span>FIELD NOTES</span><i/> <time>{new Date(post.date).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"})}</time><i/> <span>{readingTime} MIN READ</span></div>
      <h1>{post.title}</h1>
      <p className="post-summary">{post.summary}</p>
    </header>
    <div className="article-content" dangerouslySetInnerHTML={{__html:post.html}}/>
    <a className="back-link post-end-link" href="/posts/">← More writing</a>
  </main>;
}
