import Link from "next/link";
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

const STANDARD_CARD_CLASS =
  "w-full sm:w-[calc(50%-0.4375rem)] xl:w-[calc(33.333%-0.5834rem)]";

const HIRAGANA_GROUPS: GroupSelectionCardProps[] = [
  {
    label: "A",
    badge: "5/5",
    className: STANDARD_CARD_CLASS,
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
    className: STANDARD_CARD_CLASS,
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
    className: STANDARD_CARD_CLASS,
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
    className: STANDARD_CARD_CLASS,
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
    className: STANDARD_CARD_CLASS,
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
    className: STANDARD_CARD_CLASS,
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
    className: STANDARD_CARD_CLASS,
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
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "や", romaji: "ya" },
      { kana: "ゆ", romaji: "yu" },
      { kana: "よ", romaji: "yo" },
    ],
  },
  {
    label: "R",
    badge: "5/5",
    className: STANDARD_CARD_CLASS,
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
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "わ", romaji: "wa" },
      { kana: "を", romaji: "wo" },
      { kana: "ん", romaji: "n" },
    ],
  },
  {
    label: "G / Dakuon",
    badge: "5/5",
    className: STANDARD_CARD_CLASS,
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
    className: STANDARD_CARD_CLASS,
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
    className: STANDARD_CARD_CLASS,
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
    className: STANDARD_CARD_CLASS,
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
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "ぱ", romaji: "pa" },
      { kana: "ぴ", romaji: "pi" },
      { kana: "ぷ", romaji: "pu" },
      { kana: "ぺ", romaji: "pe" },
      { kana: "ぽ", romaji: "po" },
    ],
  },
  {
    label: "KY / Yōon",
    badge: "3/3",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "きゃ", romaji: "kya" },
      { kana: "きゅ", romaji: "kyu" },
      { kana: "きょ", romaji: "kyo" },
    ],
  },
  {
    label: "GY / Yōon",
    badge: "3/3",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "ぎゃ", romaji: "gya" },
      { kana: "ぎゅ", romaji: "gyu" },
      { kana: "ぎょ", romaji: "gyo" },
    ],
  },
  {
    label: "SH / Yōon",
    badge: "3/3",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "しゃ", romaji: "sha" },
      { kana: "しゅ", romaji: "shu" },
      { kana: "しょ", romaji: "sho" },
    ],
  },
  {
    label: "J / Yōon",
    badge: "3/3",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "じゃ", romaji: "ja" },
      { kana: "じゅ", romaji: "ju" },
      { kana: "じょ", romaji: "jo" },
    ],
  },
  {
    label: "CH / Yōon",
    badge: "3/3",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "ちゃ", romaji: "cha" },
      { kana: "ちゅ", romaji: "chu" },
      { kana: "ちょ", romaji: "cho" },
    ],
  },
  {
    label: "NY / Yōon",
    badge: "3/3",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "にゃ", romaji: "nya" },
      { kana: "にゅ", romaji: "nyu" },
      { kana: "にょ", romaji: "nyo" },
    ],
  },
  {
    label: "HY / Yōon",
    badge: "3/3",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "ひゃ", romaji: "hya" },
      { kana: "ひゅ", romaji: "hyu" },
      { kana: "ひょ", romaji: "hyo" },
    ],
  },
  {
    label: "BY / Yōon",
    badge: "3/3",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "びゃ", romaji: "bya" },
      { kana: "びゅ", romaji: "byu" },
      { kana: "びょ", romaji: "byo" },
    ],
  },
  {
    label: "PY / Yōon",
    badge: "3/3",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "ぴゃ", romaji: "pya" },
      { kana: "ぴゅ", romaji: "pyu" },
      { kana: "ぴょ", romaji: "pyo" },
    ],
  },
  {
    label: "MY / Yōon",
    badge: "3/3",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "みゃ", romaji: "mya" },
      { kana: "みゅ", romaji: "myu" },
      { kana: "みょ", romaji: "myo" },
    ],
  },
  {
    label: "RY / Yōon",
    badge: "3/3",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "りゃ", romaji: "rya" },
      { kana: "りゅ", romaji: "ryu" },
      { kana: "りょ", romaji: "ryo" },
    ],
  },
  {
    label: "Archaic",
    badge: "2 chars",
    selected: false,
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "ゐ", romaji: "wi" },
      { kana: "ゑ", romaji: "we" },
    ],
  },
];

const CONFIG_GROUPS = [
  {
    title: "Quiz Mode",
    options: ["Classic (Fixed Pool)", "Infinity (Endless Drill)"],
  },
  {
    title: "Quiz Direction",
    options: ["Kana → Rōmaji", "Rōmaji → Kana"],
  },
  {
    title: "Input Style",
    options: ["Multiple Choice", "Typing Input"],
  },
];

export default function HiraganaPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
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

          <div className="mt-5 flex flex-wrap gap-3.5">
            {HIRAGANA_GROUPS.map((group) => (
              <GroupSelectionCard key={group.label} {...group} />
            ))}
          </div>
        </div>

        <aside className="flex flex-col gap-6 lg:col-span-1">
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6">
            <h2 className="text-lg font-semibold tracking-tight text-stone-900">
              Quiz Configuration
            </h2>

            <div className="mt-5 flex flex-col gap-5">
              {CONFIG_GROUPS.map((group) => (
                <div key={group.title}>
                  <p className="text-xs font-medium text-stone-700">
                    {group.title}
                  </p>
                  <div className="mt-2 flex rounded-full border border-stone-200 bg-stone-50 p-1">
                    {group.options.map((option, index) => (
                      <button
                        key={option}
                        type="button"
                        className={`flex-1 cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                          index === 0
                            ? "bg-[#2b4c7e] text-white shadow-2xs"
                            : "text-stone-600 hover:text-stone-900"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6">
            <h2 className="text-lg font-semibold tracking-tight text-stone-900">
              Summary
            </h2>

            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-stone-500">Selected:</dt>
                <dd className="font-semibold text-stone-900">46 Characters</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-stone-500">Estimated Questions:</dt>
                <dd className="font-semibold text-stone-900">46</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-stone-500">Mode:</dt>
                <dd className="font-semibold text-stone-900">
                  Classic (Multiple Choice)
                </dd>
              </div>
            </dl>

            <Link
              href="/hiragana/quiz"
              className="mt-5 block w-full rounded-xl bg-[#2b4c7e] px-4 py-2.5 text-center text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#233e68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4c7e] focus-visible:ring-offset-2"
            >
              Start Hiragana Quiz →
            </Link>

            <Link
              href="/"
              className="mt-3 block text-center text-xs font-medium text-stone-500 transition-colors hover:text-stone-900"
            >
              ← Back to Script Selection
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
