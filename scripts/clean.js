import { readdirSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const keep = new Set([
  ".git",
  ".gitignore",
  "README.md",
  "index.html",
  "lib",
  "package-lock.json",
  "package.json",
  "public",
  "scripts",
  "server.js",
  "src",
  "vite.config.js",
]);

const removed = [];

for (const name of readdirSync(root)) {
  if (keep.has(name)) continue;
  rmSync(path.join(root, name), { recursive: true, force: true });
  removed.push(name);
}

if (removed.length === 0) {
  console.log("Nothing to remove. The project is already down to source files.");
} else {
  console.log(`Removed ${removed.join(", ")}`);
  console.log("Restore dependencies with npm ci, then rebuild with npm run build.");
}
