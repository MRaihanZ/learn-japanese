export interface KanaGroupItem {
  kana: string;
  romaji: string;
}

export interface KanaGroupCardData {
  label: string;
  badge: string;
  items: KanaGroupItem[];
  selected?: boolean;
  hasMore?: boolean;
}
