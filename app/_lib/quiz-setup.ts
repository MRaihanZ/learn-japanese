import { GROUP_LABEL_META, getKanaItemsForScript } from "../_data/kana";
import type {
  InputStyle,
  KanaGroup,
  KanaScript,
  QuizConfig,
  QuizDirection,
  QuizMode,
} from "../_types/kana";
import type { KanaGroupCardData, KanaGroupCategory } from "../_types/kana-group";

export interface CategoryFilterOption {
  label: string;
  categories: KanaGroupCategory[];
}

export const CATEGORY_FILTERS: readonly CategoryFilterOption[] = [
  { label: "Basic (Gojūon)", categories: ["gojuuon"] },
  { label: "Voiced (Dakuon)", categories: ["dakuon", "handakuon"] },
  { label: "Yōon (Combinations)", categories: ["youon"] },
  { label: "Archaic", categories: ["archaic"] },
];

export const MODE_OPTIONS: readonly { value: QuizMode; label: string }[] = [
  { value: "classic", label: "Classic (Fixed Pool)" },
  { value: "infinity", label: "Infinity (Endless Drill)" },
];

export const DIRECTION_OPTIONS: readonly {
  value: QuizDirection;
  label: string;
}[] = [
  { value: "kana-to-romaji", label: "Kana → Rōmaji" },
  { value: "romaji-to-kana", label: "Rōmaji → Kana" },
];

export const INPUT_STYLE_OPTIONS: readonly {
  value: InputStyle;
  label: string;
}[] = [
  { value: "multiple-choice", label: "Multiple Choice" },
  { value: "typing", label: "Typing Input" },
];

export function getDefaultSelectedLabels(
  groups: readonly KanaGroupCardData[],
): string[] {
  return groups
    .filter((group) => group.selected !== false)
    .map((group) => group.label);
}

export function toggleLabel(
  selectedLabels: readonly string[],
  label: string,
): string[] {
  return selectedLabels.includes(label)
    ? selectedLabels.filter((item) => item !== label)
    : [...selectedLabels, label];
}

export function toggleCategoryLabels(
  selectedLabels: readonly string[],
  groups: readonly KanaGroupCardData[],
  categories: readonly KanaGroupCategory[],
): string[] {
  const targetLabels = groups
    .filter((group) => categories.includes(group.group))
    .map((group) => group.label);

  const allTargetSelected = targetLabels.every((label) =>
    selectedLabels.includes(label),
  );

  if (allTargetSelected) {
    return selectedLabels.filter((label) => !targetLabels.includes(label));
  }

  const next = new Set(selectedLabels);
  for (const label of targetLabels) {
    next.add(label);
  }
  return Array.from(next);
}

export function isCategorySelected(
  selectedLabels: readonly string[],
  groups: readonly KanaGroupCardData[],
  categories: readonly KanaGroupCategory[],
): boolean {
  const targetLabels = groups
    .filter((group) => categories.includes(group.group))
    .map((group) => group.label);

  return (
    targetLabels.length > 0 &&
    targetLabels.every((label) => selectedLabels.includes(label))
  );
}

export function countSelectedCharacters(
  groups: readonly KanaGroupCardData[],
  selectedLabels: readonly string[],
): number {
  const labelSet = new Set(selectedLabels);
  return groups
    .filter((group) => labelSet.has(group.label))
    .reduce((sum, group) => sum + group.items.length, 0);
}

export function countTotalCharacters(
  groups: readonly KanaGroupCardData[],
): number {
  return groups.reduce((sum, group) => sum + group.items.length, 0);
}

export interface BuildQuizConfigInput {
  script: KanaScript;
  selectedLabels: readonly string[];
  mode: QuizMode;
  direction: QuizDirection;
  inputStyle: InputStyle;
}

export function buildQuizConfigFromSelection({
  script,
  selectedLabels,
  mode,
  direction,
  inputStyle,
}: BuildQuizConfigInput): QuizConfig {
  const selectedGroups = new Set<KanaGroup>();
  const selectedRows = new Set<string>();
  let includeArchaic = false;

  for (const label of selectedLabels) {
    const meta = GROUP_LABEL_META[label];
    if (!meta) {
      continue;
    }

    if (meta.isArchaic) {
      includeArchaic = true;
    } else {
      selectedGroups.add(meta.group);
      selectedRows.add(meta.row);
    }
  }

  const archaicIds = includeArchaic
    ? getKanaItemsForScript(script)
        .filter((item) => item.isArchaic)
        .map((item) => item.id)
    : [];

  return {
    scripts: [script],
    selectedGroups: Array.from(selectedGroups),
    selectedRows: Array.from(selectedRows),
    customIds: [],
    includeArchaic,
    archaicIds,
    mode,
    direction,
    inputStyle,
  };
}

export function resolveSelectedKanaIds(
  script: KanaScript,
  selectedLabels: readonly string[],
): string[] {
  const config = buildQuizConfigFromSelection({
    script,
    selectedLabels,
    mode: "classic",
    direction: "kana-to-romaji",
    inputStyle: "multiple-choice",
  });

  const scriptItems = getKanaItemsForScript(script);
  const groupSet = new Set(config.selectedGroups);
  const rowSet = new Set(config.selectedRows);
  const archaicSet = new Set(config.archaicIds);

  return scriptItems
    .filter((item) => {
      if (item.isArchaic) {
        return config.includeArchaic && archaicSet.has(item.id);
      }
      return groupSet.has(item.group) && rowSet.has(item.row);
    })
    .map((item) => item.id);
}

export interface BuildMixedQuizConfigInput {
  hiraganaLabels: readonly string[];
  katakanaLabels: readonly string[];
  mode: QuizMode;
  direction: QuizDirection;
  inputStyle: InputStyle;
}

export function buildMixedQuizConfigFromSelection({
  hiraganaLabels,
  katakanaLabels,
  mode,
  direction,
  inputStyle,
}: BuildMixedQuizConfigInput): QuizConfig {
  const hiraganaIds = resolveSelectedKanaIds("hiragana", hiraganaLabels);
  const katakanaIds = resolveSelectedKanaIds("katakana", katakanaLabels);
  const scripts: KanaScript[] = [];

  if (hiraganaIds.length > 0) {
    scripts.push("hiragana");
  }
  if (katakanaIds.length > 0) {
    scripts.push("katakana");
  }

  return {
    scripts,
    selectedGroups: [],
    selectedRows: [],
    customIds: [...hiraganaIds, ...katakanaIds],
    includeArchaic: false,
    archaicIds: [],
    mode,
    direction,
    inputStyle,
  };
}
