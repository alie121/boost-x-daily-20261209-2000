import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const data = JSON.parse(raw) as unknown;
if (typeof data !== "object" || data === null || !Array.isArray((data as { posts?: unknown }).posts)) {
  throw new Error("POSTS.json must be an object with a posts array");
}
const posts = (data as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must list 1 to 4 posts");
}
for (const url of posts) {
  if (typeof url !== "string" || !/^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]{1,15}\/status\/[0-9]+$/.test(url)) {
    throw new Error(`not a valid X status URL: ${String(url)}`);
  }
}

mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outDir, "POSTS.json"));
