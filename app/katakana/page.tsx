import KanaQuizSetup from "../_components/kana-quiz-setup";
import katakanaGroupsData from "../_data/katakana-groups.json";
import type { KanaGroupCardData } from "../_types/kana-group";

const KATAKANA_GROUPS = katakanaGroupsData as KanaGroupCardData[];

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

      <KanaQuizSetup
        groups={KATAKANA_GROUPS}
        startLabel="Start Katakana Quiz →"
        startHref="/katakana/quiz"
      />
    </section>
  );
}
