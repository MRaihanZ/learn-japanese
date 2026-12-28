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

const KATAKANA_GROUPS: GroupSelectionCardProps[] = [
  {
    label: "A",
    badge: "5/5",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "ア", romaji: "a" },
      { kana: "イ", romaji: "i" },
      { kana: "ウ", romaji: "u" },
      { kana: "エ", romaji: "e" },
      { kana: "オ", romaji: "o" },
    ],
  },
  {
    label: "K",
    badge: "5/5",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "カ", romaji: "ka" },
      { kana: "キ", romaji: "ki" },
      { kana: "ク", romaji: "ku" },
      { kana: "ケ", romaji: "ke" },
      { kana: "コ", romaji: "ko" },
    ],
  },
  {
    label: "S",
    badge: "5/5",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "サ", romaji: "sa" },
      { kana: "シ", romaji: "shi" },
      { kana: "ス", romaji: "su" },
      { kana: "セ", romaji: "se" },
      { kana: "ソ", romaji: "so" },
    ],
  },
  {
    label: "T",
    badge: "5/5",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "タ", romaji: "ta" },
      { kana: "チ", romaji: "chi" },
      { kana: "ツ", romaji: "tsu" },
      { kana: "テ", romaji: "te" },
      { kana: "ト", romaji: "to" },
    ],
  },
  {
    label: "N",
    badge: "5/5",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "ナ", romaji: "na" },
      { kana: "ニ", romaji: "ni" },
      { kana: "ヌ", romaji: "nu" },
      { kana: "ネ", romaji: "ne" },
      { kana: "ノ", romaji: "no" },
    ],
  },
  {
    label: "H",
    badge: "5/5",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "ハ", romaji: "ha" },
      { kana: "ヒ", romaji: "hi" },
      { kana: "フ", romaji: "fu" },
      { kana: "ヘ", romaji: "he" },
      { kana: "ホ", romaji: "ho" },
    ],
  },
  {
    label: "M",
    badge: "5/5",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "マ", romaji: "ma" },
      { kana: "ミ", romaji: "mi" },
      { kana: "ム", romaji: "mu" },
      { kana: "メ", romaji: "me" },
      { kana: "モ", romaji: "mo" },
    ],
  },
  {
    label: "Y",
    badge: "3/3",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "ヤ", romaji: "ya" },
      { kana: "ユ", romaji: "yu" },
      { kana: "ヨ", romaji: "yo" },
    ],
  },
  {
    label: "R",
    badge: "5/5",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "ラ", romaji: "ra" },
      { kana: "リ", romaji: "ri" },
      { kana: "ル", romaji: "ru" },
      { kana: "レ", romaji: "re" },
      { kana: "ロ", romaji: "ro" },
    ],
  },
  {
    label: "W / N",
    badge: "3/3",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "ワ", romaji: "wa" },
      { kana: "ヲ", romaji: "wo" },
      { kana: "ン", romaji: "n" },
    ],
  },
  {
    label: "G / Dakuon",
    badge: "5/5",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "ガ", romaji: "ga" },
      { kana: "ギ", romaji: "gi" },
      { kana: "グ", romaji: "gu" },
      { kana: "ゲ", romaji: "ge" },
      { kana: "ゴ", romaji: "go" },
    ],
  },
  {
    label: "Z / Dakuon",
    badge: "5/5",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "ザ", romaji: "za" },
      { kana: "ジ", romaji: "ji" },
      { kana: "ズ", romaji: "zu" },
      { kana: "ゼ", romaji: "ze" },
      { kana: "ゾ", romaji: "zo" },
    ],
  },
  {
    label: "D / Dakuon",
    badge: "5/5",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "ダ", romaji: "da" },
      { kana: "ヂ", romaji: "ji/dzu" },
      { kana: "ヅ", romaji: "zu/dzu" },
      { kana: "デ", romaji: "de" },
      { kana: "ド", romaji: "do" },
    ],
  },
  {
    label: "B / Dakuon",
    badge: "5/5",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "バ", romaji: "ba" },
      { kana: "ビ", romaji: "bi" },
      { kana: "ブ", romaji: "bu" },
      { kana: "ベ", romaji: "be" },
      { kana: "ボ", romaji: "bo" },
    ],
  },
  {
    label: "P / Handakuon",
    badge: "5/5",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "パ", romaji: "pa" },
      { kana: "ピ", romaji: "pi" },
      { kana: "プ", romaji: "pu" },
      { kana: "ペ", romaji: "pe" },
      { kana: "ポ", romaji: "po" },
    ],
  },
  {
    label: "KY / Yōon",
    badge: "3/3",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "キャ", romaji: "kya" },
      { kana: "キュ", romaji: "kyu" },
      { kana: "キョ", romaji: "kyo" },
    ],
  },
  {
    label: "GY / Yōon",
    badge: "3/3",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "ギャ", romaji: "gya" },
      { kana: "ギュ", romaji: "gyu" },
      { kana: "ギョ", romaji: "gyo" },
    ],
  },
  {
    label: "SH / Yōon",
    badge: "3/3",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "シャ", romaji: "sha" },
      { kana: "シュ", romaji: "shu" },
      { kana: "ショ", romaji: "sho" },
    ],
  },
  {
    label: "J / Yōon",
    badge: "3/3",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "ジャ", romaji: "ja" },
      { kana: "ジュ", romaji: "ju" },
      { kana: "ジョ", romaji: "jo" },
    ],
  },
  {
    label: "CH / Yōon",
    badge: "3/3",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "チャ", romaji: "cha" },
      { kana: "チュ", romaji: "chu" },
      { kana: "チョ", romaji: "cho" },
    ],
  },
  {
    label: "NY / Yōon",
    badge: "3/3",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "ニャ", romaji: "nya" },
      { kana: "ニュ", romaji: "nyu" },
      { kana: "ニョ", romaji: "nyo" },
    ],
  },
  {
    label: "HY / Yōon",
    badge: "3/3",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "ヒャ", romaji: "hya" },
      { kana: "ヒュ", romaji: "hyu" },
      { kana: "ヒョ", romaji: "hyo" },
    ],
  },
  {
    label: "BY / Yōon",
    badge: "3/3",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "ビャ", romaji: "bya" },
      { kana: "ビュ", romaji: "byu" },
      { kana: "ビョ", romaji: "byo" },
    ],
  },
  {
    label: "PY / Yōon",
    badge: "3/3",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "ピャ", romaji: "pya" },
      { kana: "ピュ", romaji: "pyu" },
      { kana: "ピョ", romaji: "pyo" },
    ],
  },
  {
    label: "MY / Yōon",
    badge: "3/3",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "ミャ", romaji: "mya" },
      { kana: "ミュ", romaji: "myu" },
      { kana: "ミョ", romaji: "myo" },
    ],
  },
  {
    label: "RY / Yōon",
    badge: "3/3",
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "リャ", romaji: "rya" },
      { kana: "リュ", romaji: "ryu" },
      { kana: "リョ", romaji: "ryo" },
    ],
  },
  {
    label: "Archaic",
    badge: "2 chars",
    selected: false,
    className: STANDARD_CARD_CLASS,
    items: [
      { kana: "ヰ", romaji: "wi" },
      { kana: "ヱ", romaji: "we" },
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

export default function KatakanaPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          Katakana Quiz Setup
        </h1>
        <div className="mt-2.5 flex flex-wrap items-center gap-3">
          <p className="text-sm text-stone-600 sm:text-base">
            カタカナ 練習設定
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
            {KATAKANA_GROUPS.map((group) => (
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
              href="/katakana/quiz"
              className="mt-5 block w-full rounded-xl bg-[#2b4c7e] px-4 py-2.5 text-center text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#233e68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4c7e] focus-visible:ring-offset-2"
            >
              Start Katakana Quiz →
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
