export type KanaGroupCategory =
  | "gojuuon"
  | "dakuon"
  | "handakuon"
  | "youon"
  | "archaic";

export interface KanaGroupItem {
  kana: string;
  romaji: string;
}

export interface KanaGroupCardData {
  label: string;
  group: KanaGroupCategory;
  badge: string;
  items: KanaGroupItem[];
  selected?: boolean;
  hasMore?: boolean;
}
