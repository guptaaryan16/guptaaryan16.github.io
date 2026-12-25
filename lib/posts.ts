import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked, type Tokens } from "marked";

const postsDir = path.join(process.cwd(), "content/posts");

export type PostHeading = {
  id: string;
  text: string;
  level: 2 | 3;
};

export type Post = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  date: string;
  readingTime: number;
  tags: string[];
  headings: PostHeading[];
  html: string;
};

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]*>/g, "")
    .replace(/&[a-z0-9#]+;/gi, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function stripMarkdown(value: string): string {
  return value
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]*>/g, " ")
    .replace(/[#>*_~]/g, " ")
    .trim();
}

function renderMarkdown(slug: string, markdown: string): { html: string; headings: PostHeading[] } {
  const headings: PostHeading[] = [];
  const seenIds = new Map<string, number>();
  const marked = new Marked({ gfm: true, breaks: false });

  marked.use({
    renderer: {
      heading(token: Tokens.Heading) {
        const innerHtml = this.parser.parseInline(token.tokens);
        const plainText = token.text.replace(/<[^>]*>/g, "").trim();
        const baseId = slugifyHeading(plainText) || "section";
        const count = seenIds.get(baseId) ?? 0;
        seenIds.set(baseId, count + 1);
        const id = count === 0 ? baseId : `${baseId}-${count + 1}`;

        if (token.depth === 2 || token.depth === 3) {
          headings.push({ id, text: plainText, level: token.depth });
        }

        const anchor =
          token.depth === 2 || token.depth === 3
            ? ` <a class="heading-anchor" href="#${id}" aria-label="Link to ${escapeHtml(plainText)}">#</a>`
            : "";

        return `<h${token.depth} id="${id}">${innerHtml}${anchor}</h${token.depth}>\n`;
      },
      code(token: Tokens.Code) {
        const rawLang = (token.lang ?? "").trim().split(/\s+/)[0] ?? "";
        const safeLang = rawLang.replace(/[^a-zA-Z0-9+#._-]/g, "");
        const label = safeLang || "code";
        const escapedCode = escapeHtml(token.text);
        return `<div class="code-block" data-code-block><div class="code-block-header"><span class="code-lang">${escapeHtml(label)}</span><button type="button" class="copy-btn" aria-label="Copy code">Copy</button></div><pre><code${safeLang ? ` class="language-${escapeHtml(safeLang)}"` : ""}>${escapedCode}</code></pre></div>\n`;
      },
      image(token: Tokens.Image) {
        const href = token.href?.startsWith("./images/")
          ? `/posts/${slug}/${token.href.slice(2)}`
          : (token.href ?? "");
        const alt = escapeHtml(token.text ?? "");
        const titleAttr = token.title ? ` title="${escapeHtml(token.title)}"` : "";
        return `<figure class="post-figure"><img src="${escapeHtml(href)}" alt="${alt}" loading="lazy" decoding="async"${titleAttr}/>${alt ? `<figcaption>${alt}</figcaption>` : ""}</figure>`;
      },
      link(token: Tokens.Link) {
        const href = token.href ?? "";
        const innerHtml = this.parser.parseInline(token.tokens);
        const isExternal = /^https?:\/\//i.test(href);
        const titleAttr = token.title ? ` title="${escapeHtml(token.title)}"` : "";
        const externalAttrs = isExternal ? ' target="_blank" rel="noreferrer"' : "";
        return `<a href="${escapeHtml(href)}"${titleAttr}${externalAttrs}>${innerHtml}</a>`;
      },
    },
  });

  const html = marked.parse(markdown) as string;
  return { html, headings };
}

export function getPosts(): Post[] {
  return fs
    .readdirSync(postsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .flatMap((entry) => {
      const slug = entry.name;
      const file = path.join(postsDir, slug, "index.md");
      if (!fs.existsSync(file)) return [];

      const { data, content } = matter(fs.readFileSync(file, "utf8"));
      if (data.draft === true) return [];

      const words = stripMarkdown(content).split(/\s+/).filter(Boolean).length;
      const readingTime = Math.max(1, Math.ceil(words / 220));
      const { html, headings } = renderMarkdown(slug, content);
      const summary = String(data.summary ?? "").trim();
      const description = String(data.description ?? summary).trim();
      const tags = Array.isArray(data.tags)
        ? data.tags.map((tag) => String(tag).trim()).filter(Boolean)
        : [];

      return [
        {
          slug,
          title: String(data.title ?? slug),
          summary,
          description,
          date: data.date?.toISOString?.() ?? String(data.date ?? ""),
          readingTime,
          tags,
          headings,
          html,
        },
      ];
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((post) => post.slug === slug);
}

export function formatShortDate(dateString: string): string {
  return new Date(dateString)
    .toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "2-digit",
    })
    .toUpperCase();
}

export function formatLongDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
