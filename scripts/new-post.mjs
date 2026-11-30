import fs from "node:fs";
import path from "node:path";

const [slugInput, ...titleParts] = process.argv.slice(2);
const title = titleParts.join(" ").trim();
const slug = (slugInput ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

if (!slug || !title) {
  console.error('Usage: npm run new:post -- <slug> "Post title"');
  process.exit(1);
}

const directory = path.join("content", "posts", slug);
if (fs.existsSync(directory)) {
  console.error(`A post already exists at ${directory}`);
  process.exit(1);
}

fs.mkdirSync(directory, { recursive: true });
const date = new Date().toISOString().slice(0, 10);
const frontmatter = `---\ntitle: "${title.replaceAll('"', '\\"')}"\ndate: ${date}\ndraft: true\nsummary: "Add a one sentence summary."\n---\n\nWrite your post in Markdown.\n`;
fs.writeFileSync(path.join(directory, "index.md"), frontmatter);
console.log(`Created ${directory}/index.md. Set draft: false when it is ready to publish.`);
