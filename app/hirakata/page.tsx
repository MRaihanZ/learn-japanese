import KanaQuizSetup from "../_components/kana-quiz-setup";
import { HIRAGANA_GROUPS, KATAKANA_GROUPS } from "../_data/kana";
import { countTotalCharacters } from "../_lib/quiz-setup";

const TOTAL_MIXED_CHARACTERS =
  countTotalCharacters(HIRAGANA_GROUPS) + countTotalCharacters(KATAKANA_GROUPS);

export default function HirakataPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          Hiragana &amp; Katakana Quiz Setup
        </h1>
        <div className="mt-2.5 flex flex-wrap items-center gap-3">
          <p className="text-sm text-stone-600 sm:text-base">
            ひらがな・カタカナ 練習設定
          </p>
          <span className="inline-flex items-center rounded-full bg-stone-200/70 px-2.5 py-0.5 text-xs font-medium text-stone-700">
            {TOTAL_MIXED_CHARACTERS} Characters Available
          </span>
        </div>
      </div>

      <KanaQuizSetup
        script="hirakata"
        hiraganaGroups={HIRAGANA_GROUPS}
        katakanaGroups={KATAKANA_GROUPS}
        startLabel="Start Mixed Quiz →"
        startHref="/hirakata/quiz"
        readingStartLabel="Start Mixed Reading →"
        readingHref="/hirakata/reading"
      />
    </section>
  );
}
