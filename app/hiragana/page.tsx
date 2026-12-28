import GroupFilterButton from "../_components/group-filter-button";
import GroupSelectionCard, {
  type GroupSelectionCardProps,
} from "../_components/group-selection-card";

const FILTER_BUTTONS = [
  "Select All",
  "Deselect All",
  "Basic (Gojūon)",
  "Voiced (Dakuon)",
  "Yōon (Combinations)",
];

const HIRAGANA_GROUPS: GroupSelectionCardProps[] = [
  {
    label: "A",
    badge: "5/5",
    items: [
      { kana: "あ", romaji: "a" },
      { kana: "い", romaji: "i" },
      { kana: "う", romaji: "u" },
      { kana: "え", romaji: "e" },
      { kana: "お", romaji: "o" },
    ],
  },
  {
    label: "K",
    badge: "5/5",
    items: [
      { kana: "か", romaji: "ka" },
      { kana: "き", romaji: "ki" },
      { kana: "く", romaji: "ku" },
      { kana: "け", romaji: "ke" },
      { kana: "こ", romaji: "ko" },
    ],
  },
  {
    label: "S",
    badge: "5/5",
    items: [
      { kana: "さ", romaji: "sa" },
      { kana: "し", romaji: "shi" },
      { kana: "す", romaji: "su" },
      { kana: "せ", romaji: "se" },
      { kana: "そ", romaji: "so" },
    ],
  },
  {
    label: "T",
    badge: "5/5",
    items: [
      { kana: "た", romaji: "ta" },
      { kana: "ち", romaji: "chi" },
      { kana: "つ", romaji: "tsu" },
      { kana: "て", romaji: "te" },
      { kana: "と", romaji: "to" },
    ],
  },
  {
    label: "N",
    badge: "5/5",
    items: [
      { kana: "な", romaji: "na" },
      { kana: "に", romaji: "ni" },
      { kana: "ぬ", romaji: "nu" },
      { kana: "ね", romaji: "ne" },
      { kana: "の", romaji: "no" },
    ],
  },
  {
    label: "H",
    badge: "5/5",
    items: [
      { kana: "は", romaji: "ha" },
      { kana: "ひ", romaji: "hi" },
      { kana: "ふ", romaji: "fu" },
      { kana: "へ", romaji: "he" },
      { kana: "ほ", romaji: "ho" },
    ],
  },
  {
    label: "M",
    badge: "5/5",
    items: [
      { kana: "ま", romaji: "ma" },
      { kana: "み", romaji: "mi" },
      { kana: "む", romaji: "mu" },
      { kana: "め", romaji: "me" },
      { kana: "も", romaji: "mo" },
    ],
  },
  {
    label: "Y",
    badge: "3/3",
    items: [
      { kana: "や", romaji: "ya" },
      { kana: "ゆ", romaji: "yu" },
      { kana: "よ", romaji: "yo" },
    ],
  },
  {
    label: "R",
    badge: "5/5",
    items: [
      { kana: "ら", romaji: "ra" },
      { kana: "り", romaji: "ri" },
      { kana: "る", romaji: "ru" },
      { kana: "れ", romaji: "re" },
      { kana: "ろ", romaji: "ro" },
    ],
  },
  {
    label: "W / N",
    badge: "3/3",
    items: [
      { kana: "わ", romaji: "wa" },
      { kana: "を", romaji: "wo" },
      { kana: "ん", romaji: "n" },
    ],
  },
  {
    label: "G / Dakuon",
    badge: "5/5",
    items: [
      { kana: "が", romaji: "ga" },
      { kana: "ぎ", romaji: "gi" },
      { kana: "ぐ", romaji: "gu" },
      { kana: "げ", romaji: "ge" },
      { kana: "ご", romaji: "go" },
    ],
  },
  {
    label: "Z / Dakuon",
    badge: "5/5",
    items: [
      { kana: "ざ", romaji: "za" },
      { kana: "じ", romaji: "ji" },
      { kana: "ず", romaji: "zu" },
      { kana: "ぜ", romaji: "ze" },
      { kana: "ぞ", romaji: "zo" },
    ],
  },
  {
    label: "D / Dakuon",
    badge: "5/5",
    items: [
      { kana: "だ", romaji: "da" },
      { kana: "ぢ", romaji: "ji/dzu" },
      { kana: "づ", romaji: "zu/dzu" },
      { kana: "で", romaji: "de" },
      { kana: "ど", romaji: "do" },
    ],
  },
  {
    label: "B / Dakuon",
    badge: "5/5",
    items: [
      { kana: "ば", romaji: "ba" },
      { kana: "び", romaji: "bi" },
      { kana: "ぶ", romaji: "bu" },
      { kana: "べ", romaji: "be" },
      { kana: "ぼ", romaji: "bo" },
    ],
  },
  {
    label: "P / Handakuon",
    badge: "5/5",
    items: [
      { kana: "ぱ", romaji: "pa" },
      { kana: "ぴ", romaji: "pi" },
      { kana: "ぷ", romaji: "pu" },
      { kana: "ぺ", romaji: "pe" },
      { kana: "ぽ", romaji: "po" },
    ],
  },
  {
    label: "Yōon / Digraphs",
    badge: "33 chars",
    hasMore: true,
    items: [
      { kana: "きゃ", romaji: "kya" },
      { kana: "きゅ", romaji: "kyu" },
      { kana: "きょ", romaji: "kyo" },
      { kana: "しゃ", romaji: "sha" },
      { kana: "しゅ", romaji: "shu" },
      { kana: "しょ", romaji: "sho" },
    ],
  },
  {
    label: "Archaic",
    badge: "2 chars",
    selected: false,
    items: [
      { kana: "ゐ", romaji: "wi" },
      { kana: "ゑ", romaji: "we" },
    ],
  },
];

export default function HiraganaPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          Hiragana Quiz Setup
        </h1>
        <div className="mt-2.5 flex flex-wrap items-center gap-3">
          <p className="text-sm text-stone-600 sm:text-base">
            ひらがな 練習設定
          </p>
          <span className="inline-flex items-center rounded-full bg-stone-200/70 px-2.5 py-0.5 text-xs font-medium text-stone-700">
            46 Characters Available
          </span>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 lg:col-span-2">
          <h2 className="text-lg font-semibold tracking-tight text-stone-900">
            Select Character Groups
          </h2>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {FILTER_BUTTONS.map((label) => (
              <GroupFilterButton key={label}>{label}</GroupFilterButton>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
            {HIRAGANA_GROUPS.map((group) => (
              <GroupSelectionCard key={group.label} {...group} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
