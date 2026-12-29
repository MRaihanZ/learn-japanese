import { describe, expect, it } from "vitest";
import {
  HIRAGANA_GROUPS,
  HIRAGANA_ITEMS,
  KANA_ITEMS,
  KATAKANA_GROUPS,
  KATAKANA_ITEMS,
} from "../app/_data/kana";
import {
  isValidScriptKana,
  validateKanaDataset,
} from "../app/_lib/kana-validation";
import type { KanaItem } from "../app/_types/kana";

describe("canonical kana dataset", () => {
  it("contains 106 hiragana and 106 katakana items (212 total)", () => {
    expect(HIRAGANA_GROUPS).toHaveLength(27);
    expect(KATAKANA_GROUPS).toHaveLength(27);
    expect(HIRAGANA_ITEMS).toHaveLength(106);
    expect(KATAKANA_ITEMS).toHaveLength(106);
    expect(KANA_ITEMS).toHaveLength(212);
  });

  it("passes full dataset validation with zero errors", () => {
    const result = validateKanaDataset(KANA_ITEMS);
    expect(result.errors).toEqual([]);
    expect(result.valid).toBe(true);
  });

  it("assigns expected aliases and disambiguation notes for edge-case kana", () => {
    const byId = new Map(KANA_ITEMS.map((item) => [item.id, item]));

    expect(byId.get("h-gojuuon-shi")?.acceptedRomaji).toEqual(["shi", "si"]);
    expect(byId.get("k-gojuuon-fu")?.acceptedRomaji).toEqual(["fu", "hu"]);
    expect(byId.get("h-dakuon-di")).toMatchObject({
      kana: "ぢ",
      romaji: "ji",
      acceptedRomaji: ["ji", "di"],
      displayNote: "D-row (di)",
    });
    expect(byId.get("k-dakuon-du")).toMatchObject({
      kana: "ヅ",
      romaji: "zu",
      acceptedRomaji: ["zu", "du", "dzu"],
      displayNote: "D-row (du / dzu)",
    });
    expect(byId.get("h-gojuuon-wi")?.isArchaic).toBe(true);
    expect(byId.get("k-gojuuon-we")?.isArchaic).toBe(true);
  });

  it("rejects cross-script typos and duplicate entries in validation", () => {
    expect(isValidScriptKana("ゼぃ", "hiragana")).toBe(false);
    expect(isValidScriptKana("し", "hiragana")).toBe(true);
    expect(isValidScriptKana("シ", "katakana")).toBe(true);
    expect(isValidScriptKana("し", "katakana")).toBe(false);

    const badDataset: KanaItem[] = [
      {
        id: "h-dup",
        script: "hiragana",
        kana: "ゼぃ",
        romaji: "zi",
        acceptedRomaji: ["zi"],
        group: "extended",
        row: "z",
        isArchaic: false,
      },
      {
        id: "k-dup-1",
        script: "katakana",
        kana: "ア",
        romaji: "a",
        acceptedRomaji: ["a"],
        group: "gojuuon",
        row: "a",
        isArchaic: false,
      },
      {
        id: "k-dup-2",
        script: "katakana",
        kana: "ア",
        romaji: "aa",
        acceptedRomaji: ["aa"],
        group: "gojuuon",
        row: "a",
        isArchaic: false,
      },
    ];

    const result = validateKanaDataset(badDataset);
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThanOrEqual(2);
  });
});
