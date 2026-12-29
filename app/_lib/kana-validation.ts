import type { KanaItem, KanaScript } from "../_types/kana";

const HIRAGANA_REGEX = /^[\u3041-\u3096\u309D-\u309F]+$/;
const KATAKANA_REGEX = /^[\u30A1-\u30FA\u30FC-\u30FF]+$/;

export interface KanaValidationResult {
  valid: boolean;
  errors: string[];
}

export function isValidScriptKana(kana: string, script: KanaScript): boolean {
  if (!kana) {
    return false;
  }

  return script === "hiragana"
    ? HIRAGANA_REGEX.test(kana)
    : KATAKANA_REGEX.test(kana);
}

export function validateKanaDataset(
  items: readonly KanaItem[],
): KanaValidationResult {
  const errors: string[] = [];
  const seenIds = new Set<string>();
  const seenPairs = new Map<string, string>();

  for (const item of items) {
    if (!item.id.trim()) {
      errors.push(`Missing id for kana "${item.kana}"`);
    } else if (seenIds.has(item.id)) {
      errors.push(`Duplicate id "${item.id}"`);
    } else {
      seenIds.add(item.id);
    }

    if (!isValidScriptKana(item.kana, item.script)) {
      errors.push(
        `Invalid Unicode range for ${item.script} item "${item.id}": "${item.kana}"`,
      );
    }

    const pairKey = `${item.script}:${item.kana}`;
    const existingRomaji = seenPairs.get(pairKey);
    if (existingRomaji !== undefined) {
      errors.push(
        `Duplicate (${item.script}, "${item.kana}") pair: "${existingRomaji}" vs "${item.romaji}"`,
      );
    } else {
      seenPairs.set(pairKey, item.romaji);
    }

    if (!item.romaji.trim() || item.romaji !== item.romaji.toLowerCase()) {
      errors.push(`Romaji must be non-empty lowercase for "${item.id}"`);
    }

    if (item.acceptedRomaji.length === 0) {
      errors.push(`Empty acceptedRomaji for "${item.id}"`);
    } else if (!item.acceptedRomaji.includes(item.romaji)) {
      errors.push(
        `Canonical romaji "${item.romaji}" missing from acceptedRomaji for "${item.id}"`,
      );
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
