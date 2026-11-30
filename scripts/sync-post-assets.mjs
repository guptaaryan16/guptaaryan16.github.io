import fs from "node:fs";
import path from "node:path";

const sourceRoot = path.join("content", "posts");
const publicRoot = path.join("public", "posts");

for (const entry of fs.readdirSync(sourceRoot, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const sourceImages = path.join(sourceRoot, entry.name, "images");
  if (!fs.existsSync(sourceImages)) continue;

  const publicImages = path.join(publicRoot, entry.name, "images");
  fs.mkdirSync(publicImages, { recursive: true });
  fs.cpSync(sourceImages, publicImages, { recursive: true, force: true });
}
