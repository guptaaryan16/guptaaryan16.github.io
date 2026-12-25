"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export type ArchivePost = {
  slug: string;
  title: string;
  summary: string;
  dateLabel: string;
  readingTime: number;
};

export function PostArchive({ posts }: { posts: ArchivePost[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return posts;
    return posts.filter(
      (post) =>
        post.title.toLowerCase().includes(normalized) ||
        post.summary.toLowerCase().includes(normalized),
    );
  }, [posts, query]);

  return (
    <>
      <div className="archive-controls">
        <label className="search-label" htmlFor="post-search">
          Filter writing
        </label>
        <input
          id="post-search"
          type="search"
          className="search-input"
          placeholder="Search posts by title or topic…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <span className="search-count">
          {filtered.length} {filtered.length === 1 ? "POST" : "POSTS"}
        </span>
      </div>

      <div className="archive-list">
        {filtered.map((post) => (
          <Link className="entry" key={post.slug} href={`/posts/${post.slug}/`}>
            <div className="entry-meta">
              <time>{post.dateLabel}</time>
              <span>{post.readingTime} MIN</span>
            </div>
            <div>
              <h2>
                {post.title} <span className="entry-arrow">↗</span>
              </h2>
              <p>{post.summary}</p>
            </div>
          </Link>
        ))}

        {filtered.length === 0 && (
          <div className="empty-state">
            <p>No posts match “{query}”.</p>
            <button type="button" className="reset-btn" onClick={() => setQuery("")}>
              Clear search
            </button>
          </div>
        )}
      </div>
    </>
  );
}
