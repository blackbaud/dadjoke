import assert from "node:assert/strict";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { spawnSync } from "node:child_process";

const rootDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const distDir = path.join(rootDir, "dist");

test("build creates dist with package files", () => {
  mkdirSync(distDir, { recursive: true });
  writeFileSync(path.join(distDir, "stale.txt"), "stale");

  const build = spawnSync(process.execPath, ["./scripts/build.mjs"], {
    cwd: rootDir,
  });

  assert.equal(build.status, 0, build.stderr.toString());
  for (const file of ["index.js", "LICENSE", "package.json", "README.md"]) {
    assert.equal(readFileSync(path.join(distDir, file), "utf8"),
      readFileSync(path.join(rootDir, file), "utf8"), `${file} mismatch`);
  }
  assert.equal(existsSync(path.join(distDir, "stale.txt")), false);
});
