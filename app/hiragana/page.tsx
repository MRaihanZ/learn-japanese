import KanaQuizSetup from "../_components/kana-quiz-setup";
import { HIRAGANA_GROUPS } from "../_data/kana";
import { countTotalCharacters } from "../_lib/quiz-setup";

const TOTAL_HIRAGANA_CHARACTERS = countTotalCharacters(HIRAGANA_GROUPS);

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
            {TOTAL_HIRAGANA_CHARACTERS} Characters Available
          </span>
        </div>
      </div>

      <KanaQuizSetup
        script="hiragana"
        groups={HIRAGANA_GROUPS}
        startLabel="Start Hiragana Quiz →"
        startHref="/hiragana/quiz"
      />
    </section>
  );
}
