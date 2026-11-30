import Link from "next/link";
import { getPosts } from "../../lib/posts";

export default function PostsPage() {
  return <main className="wrap archive"><div className="eyebrow">WRITING / {getPosts().length} POSTS</div><h1>Notes &amp; projects.</h1><p className="lede">Things I’ve learned while contributing to open source, working with machine learning, and finding my way into inference.</p><div className="archive-list">{getPosts().map(post=><Link className="entry" key={post.slug} href={`/posts/${post.slug}/`}><time>{new Date(post.date).toLocaleDateString("en-US",{year:"numeric",month:"short",day:"2-digit"}).toUpperCase()}</time><div><h2>{post.title} <span className="gradient">↗</span></h2><p>{post.summary}</p></div></Link>)}</div></main>;
}
