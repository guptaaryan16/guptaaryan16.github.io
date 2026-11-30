import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const postsDir = path.join(process.cwd(), "content/posts");
export type Post = { slug: string; title: string; summary: string; date: string; html: string };

export function getPosts(): Post[] {
  return fs.readdirSync(postsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .flatMap((entry) => {
      const slug = entry.name;
      const file = path.join(postsDir, slug, "index.md");
      if (!fs.existsSync(file) || slug === "hello_world") return [];

      const { data, content } = matter(fs.readFileSync(file, "utf8"));
      if (data.draft === true) return [];

      return [{
        slug,
        title: data.title ?? slug,
        summary: data.summary ?? "",
        date: data.date?.toISOString?.() ?? String(data.date ?? ""),
        html: marked.parse(content) as string,
      }];
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string) {
  return getPosts().find((post) => post.slug === slug);
}
