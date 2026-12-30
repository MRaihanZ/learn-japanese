import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

/**
 * Workaround for Next.js 16 static export on Windows:
 * `convertSegmentPathToStaticExportFilename` only replaces forward slashes `/`
 * with `.`, leaving Windows backslashes `\` as nested directories (e.g.
 * `out/hiragana/__next.hiragana/__PAGE__.txt`) while the client router requests
 * flat dotted files (`/hiragana/__next.hiragana.__PAGE__.txt`).
 *
 * In Tauri's embedded asset protocol, a missing `.txt` file falls back to
 * `index.html` with HTTP 200 and `Content-Type: text/plain`, which corrupts
 * Next.js segment prefetching and breaks client-side `<Link>` navigation.
 *
 * This normalizes any nested `__next.*` directories into flat dotted `.txt`
 * files so Windows exports match Linux/macOS exports.
 */
export function flattenStaticExportSegments(outDir) {
  if (!fs.existsSync(outDir)) {
    return 0;
  }

  let movedCount = 0;

  function collectFiles(dir) {
    const files = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        files.push(...collectFiles(fullPath));
      } else if (entry.isFile()) {
        files.push(fullPath);
      }
    }
    return files;
  }

  function walk(currentDir) {
    for (const entry of fs.readdirSync(currentDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) {
        continue;
      }

      const fullPath = path.join(currentDir, entry.name);
      if (entry.name.startsWith("__next.")) {
        const nestedFiles = collectFiles(fullPath);
        for (const nestedFile of nestedFiles) {
          const relParts = path
            .relative(currentDir, nestedFile)
            .split(path.sep)
            .filter(Boolean);
          const flattenedName = relParts.join(".");
          const destPath = path.join(currentDir, flattenedName);
          fs.copyFileSync(nestedFile, destPath);
          movedCount += 1;
        }
        fs.rmSync(fullPath, { recursive: true, force: true });
      } else {
        walk(fullPath);
      }
    }
  }

  walk(outDir);
  return movedCount;
}

function main() {
  const result = spawnSync("pnpm", ["build"], {
    stdio: "inherit",
    shell: process.platform === "win32",
    env: {
      ...process.env,
      TAURI_BUILD: "1",
    },
  });

  if (result.error) {
    console.error(result.error);
    process.exit(1);
  }

  if ((result.status ?? 1) !== 0) {
    process.exit(result.status ?? 1);
  }

  const outDir = path.resolve(process.cwd(), "out");
  const flattened = flattenStaticExportSegments(outDir);
  if (flattened > 0) {
    console.log(
      `[build-tauri] Normalized ${flattened} nested Next.js static export segment file(s) in out/.`,
    );
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
) {
  main();
}
