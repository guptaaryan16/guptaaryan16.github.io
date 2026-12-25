import fs from "node:fs";
import path from "node:path";

const [slugInput, ...titleParts] = process.argv.slice(2);
const title = titleParts.join(" ").trim();
const slug = (slugInput ?? "")
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");

if (!slug || !title) {
  console.error('Usage: npm run new:post -- <slug> "Post title"');
  process.exit(1);
}

const directory = path.join("content", "posts", slug);
if (fs.existsSync(directory)) {
  console.error(`A post already exists at ${directory}`);
  process.exit(1);
}

fs.mkdirSync(path.join(directory, "images"), { recursive: true });
const date = new Date().toISOString().slice(0, 10);
const frontmatter = `---
title: "${title.replaceAll('"', '\\"')}"
date: ${date}
draft: true
summary: "One sentence explaining what this note covers and why it matters."
description: "SEO description for search and social previews."
tags: []
---

## Problem

What question or bottleneck sparked this build?

## Architecture

Explain the design trade-offs. Drop diagrams in \`./images/\` and reference them as \`![Caption](./images/diagram.svg)\`.

## Implementation

\`\`\`cpp
// Key snippet here
\`\`\`

## Benchmarks & Lessons

Record exact hardware, measurements, and what surprised you.
`;

fs.writeFileSync(path.join(directory, "index.md"), frontmatter);
console.log(
  `Created ${directory}/index.md (with images/). Set draft: false when ready to publish.`,
);
