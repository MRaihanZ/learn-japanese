import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { flattenStaticExportSegments } from "../scripts/build-tauri.mjs";

const tempDirs: string[] = [];

function createTempOutDir() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "kana-quiz-tauri-out-"));
  tempDirs.push(dir);
  return dir;
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop();
    if (dir && fs.existsSync(dir)) {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }
});

describe("flattenStaticExportSegments", () => {
  it("flattens nested Windows __next.* segment directories into dotted filenames", () => {
    const outDir = createTempOutDir();

    const singleLevel = path.join(outDir, "hiragana", "__next.hiragana", "__PAGE__.txt");
    const nestedLevel = path.join(
      outDir,
      "hiragana",
      "quiz",
      "__next.hiragana",
      "quiz",
      "__PAGE__.txt",
    );
    const alreadyFlat = path.join(outDir, "hiragana", "__next._tree.txt");

    fs.mkdirSync(path.dirname(singleLevel), { recursive: true });
    fs.mkdirSync(path.dirname(nestedLevel), { recursive: true });
    fs.writeFileSync(singleLevel, "hiragana-page-rsc");
    fs.writeFileSync(nestedLevel, "hiragana-quiz-page-rsc");
    fs.writeFileSync(alreadyFlat, "hiragana-tree-rsc");

    const moved = flattenStaticExportSegments(outDir);

    expect(moved).toBe(2);
    expect(
      fs.readFileSync(
        path.join(outDir, "hiragana", "__next.hiragana.__PAGE__.txt"),
        "utf8",
      ),
    ).toBe("hiragana-page-rsc");
    expect(
      fs.readFileSync(
        path.join(outDir, "hiragana", "quiz", "__next.hiragana.quiz.__PAGE__.txt"),
        "utf8",
      ),
    ).toBe("hiragana-quiz-page-rsc");
    expect(fs.existsSync(path.join(outDir, "hiragana", "__next.hiragana"))).toBe(false);
    expect(
      fs.existsSync(path.join(outDir, "hiragana", "quiz", "__next.hiragana")),
    ).toBe(false);
    expect(fs.readFileSync(alreadyFlat, "utf8")).toBe("hiragana-tree-rsc");
  });

  it("is a no-op when segment files are already flat", () => {
    const outDir = createTempOutDir();
    const flatFile = path.join(outDir, "katakana", "__next.katakana.__PAGE__.txt");

    fs.mkdirSync(path.dirname(flatFile), { recursive: true });
    fs.writeFileSync(flatFile, "katakana-page-rsc");

    expect(flattenStaticExportSegments(outDir)).toBe(0);
    expect(fs.readFileSync(flatFile, "utf8")).toBe("katakana-page-rsc");
  });
});
