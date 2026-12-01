import { copyFileSync, mkdirSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const distDir = path.join(rootDir, "dist");

rmSync(distDir, { recursive: true, force: true });
mkdirSync(distDir, { recursive: true });
['index.js', 'LICENSE', 'package.json', 'README.md'].forEach((file) => {
  copyFileSync(path.join(rootDir, file), path.join(distDir, file));
});
