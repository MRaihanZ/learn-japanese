import type { KanaGroup, KanaItem, KanaScript } from "../_types/kana";
import type { KanaGroupCardData } from "../_types/kana-group";
import hiraganaGroupsRaw from "./hiragana-groups.json";
import katakanaGroupsRaw from "./katakana-groups.json";

export const HIRAGANA_GROUPS = hiraganaGroupsRaw as KanaGroupCardData[];
export const KATAKANA_GROUPS = katakanaGroupsRaw as KanaGroupCardData[];

interface GroupMapping {
  group: KanaGroup;
  row: string;
  isArchaic: boolean;
}

export const GROUP_LABEL_META: Record<string, GroupMapping> = {
  A: { group: "gojuuon", row: "a", isArchaic: false },
  K: { group: "gojuuon", row: "k", isArchaic: false },
  S: { group: "gojuuon", row: "s", isArchaic: false },
  T: { group: "gojuuon", row: "t", isArchaic: false },
  N: { group: "gojuuon", row: "n", isArchaic: false },
  H: { group: "gojuuon", row: "h", isArchaic: false },
  M: { group: "gojuuon", row: "m", isArchaic: false },
  Y: { group: "gojuuon", row: "y", isArchaic: false },
  R: { group: "gojuuon", row: "r", isArchaic: false },
  "W / N": { group: "gojuuon", row: "w", isArchaic: false },
  "G / Dakuon": { group: "dakuon", row: "g", isArchaic: false },
  "Z / Dakuon": { group: "dakuon", row: "z", isArchaic: false },
  "D / Dakuon": { group: "dakuon", row: "d", isArchaic: false },
  "B / Dakuon": { group: "dakuon", row: "b", isArchaic: false },
  "P / Handakuon": { group: "handakuon", row: "p", isArchaic: false },
  "KY / Yōon": { group: "youon", row: "ky", isArchaic: false },
  "GY / Yōon": { group: "youon", row: "gy", isArchaic: false },
  "SH / Yōon": { group: "youon", row: "sh", isArchaic: false },
  "J / Yōon": { group: "youon", row: "j", isArchaic: false },
  "CH / Yōon": { group: "youon", row: "ch", isArchaic: false },
  "NY / Yōon": { group: "youon", row: "ny", isArchaic: false },
  "HY / Yōon": { group: "youon", row: "hy", isArchaic: false },
  "BY / Yōon": { group: "youon", row: "by", isArchaic: false },
  "PY / Yōon": { group: "youon", row: "py", isArchaic: false },
  "MY / Yōon": { group: "youon", row: "my", isArchaic: false },
  "RY / Yōon": { group: "youon", row: "ry", isArchaic: false },
  Archaic: { group: "gojuuon", row: "w", isArchaic: true },
};

interface KanaOverride {
  idSlug?: string;
  romaji?: string;
  acceptedRomaji?: string[];
  displayNote?: string;
}

const KANA_OVERRIDES: Record<string, KanaOverride> = {
  // Hiragana overrides & aliases
  し: { acceptedRomaji: ["shi", "si"] },
  ち: { acceptedRomaji: ["chi", "ti"] },
  つ: { acceptedRomaji: ["tsu", "tu"] },
  ふ: { acceptedRomaji: ["fu", "hu"] },
  を: { acceptedRomaji: ["wo", "o"] },
  ん: { acceptedRomaji: ["n", "nn", "n'"] },
  じ: { acceptedRomaji: ["ji", "zi"] },
  ぢ: {
    idSlug: "di",
    romaji: "ji",
    acceptedRomaji: ["ji", "di"],
    displayNote: "D-row (di)",
  },
  づ: {
    idSlug: "du",
    romaji: "zu",
    acceptedRomaji: ["zu", "du", "dzu"],
    displayNote: "D-row (du / dzu)",
  },
  しゃ: { acceptedRomaji: ["sha", "sya"] },
  しゅ: { acceptedRomaji: ["shu", "syu"] },
  しょ: { acceptedRomaji: ["sho", "syo"] },
  ちゃ: { acceptedRomaji: ["cha", "tya", "cya"] },
  ちゅ: { acceptedRomaji: ["chu", "tyu", "cyu"] },
  ちょ: { acceptedRomaji: ["cho", "tyo", "cyo"] },
  じゃ: { acceptedRomaji: ["ja", "jya", "zya"] },
  じゅ: { acceptedRomaji: ["ju", "jyu", "zyu"] },
  じょ: { acceptedRomaji: ["jo", "jyo", "zyo"] },
  ゐ: { displayNote: "Archaic (wi)" },
  ゑ: { displayNote: "Archaic (we)" },

  // Katakana overrides & aliases
  シ: { acceptedRomaji: ["shi", "si"] },
  チ: { acceptedRomaji: ["chi", "ti"] },
  ツ: { acceptedRomaji: ["tsu", "tu"] },
  フ: { acceptedRomaji: ["fu", "hu"] },
  ヲ: { acceptedRomaji: ["wo", "o"] },
  ン: { acceptedRomaji: ["n", "nn", "n'"] },
  ジ: { acceptedRomaji: ["ji", "zi"] },
  ヂ: {
    idSlug: "di",
    romaji: "ji",
    acceptedRomaji: ["ji", "di"],
    displayNote: "D-row (di)",
  },
  ヅ: {
    idSlug: "du",
    romaji: "zu",
    acceptedRomaji: ["zu", "du", "dzu"],
    displayNote: "D-row (du / dzu)",
  },
  シャ: { acceptedRomaji: ["sha", "sya"] },
  シュ: { acceptedRomaji: ["shu", "syu"] },
  ショ: { acceptedRomaji: ["sho", "syo"] },
  チャ: { acceptedRomaji: ["cha", "tya", "cya"] },
  チュ: { acceptedRomaji: ["chu", "tyu", "cyu"] },
  チョ: { acceptedRomaji: ["cho", "tyo", "cyo"] },
  ジャ: { acceptedRomaji: ["ja", "jya", "zya"] },
  ジュ: { acceptedRomaji: ["ju", "jyu", "zyu"] },
  ジョ: { acceptedRomaji: ["jo", "jyo", "zyo"] },
  ヰ: { displayNote: "Archaic (wi)" },
  ヱ: { displayNote: "Archaic (we)" },
};

function buildKanaItems(
  script: KanaScript,
  groups: KanaGroupCardData[],
): KanaItem[] {
  const prefix = script === "hiragana" ? "h" : "k";
  const result: KanaItem[] = [];

  for (const card of groups) {
    const meta = GROUP_LABEL_META[card.label];
    if (!meta) {
      throw new Error(`Unknown kana group label: "${card.label}"`);
    }

    for (const rawItem of card.items) {
      const override = KANA_OVERRIDES[rawItem.kana];
      const canonicalRomaji = (
        override?.romaji ?? rawItem.romaji.split("/")[0]
      )
        .trim()
        .toLowerCase();
      const acceptedRomaji = override?.acceptedRomaji ?? [canonicalRomaji];
      const idSlug = override?.idSlug ?? canonicalRomaji;

      const item: KanaItem = {
        id: `${prefix}-${meta.group}-${idSlug}`,
        script,
        kana: rawItem.kana,
        romaji: canonicalRomaji,
        acceptedRomaji,
        group: meta.group,
        row: meta.row,
        isArchaic: meta.isArchaic,
      };

      if (override?.displayNote) {
        item.displayNote = override.displayNote;
      }

      result.push(item);
    }
  }

  return result;
}

export const HIRAGANA_ITEMS: readonly KanaItem[] = buildKanaItems(
  "hiragana",
  HIRAGANA_GROUPS,
);

export const KATAKANA_ITEMS: readonly KanaItem[] = buildKanaItems(
  "katakana",
  KATAKANA_GROUPS,
);

export const KANA_ITEMS: readonly KanaItem[] = [
  ...HIRAGANA_ITEMS,
  ...KATAKANA_ITEMS,
];

export function getKanaGroupsForScript(
  script: KanaScript,
): KanaGroupCardData[] {
  return script === "hiragana" ? HIRAGANA_GROUPS : KATAKANA_GROUPS;
}

export function getKanaItemsForScript(
  script: KanaScript,
): readonly KanaItem[] {
  return script === "hiragana" ? HIRAGANA_ITEMS : KATAKANA_ITEMS;
}
