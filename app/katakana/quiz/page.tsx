import Navbar from "../../_components/navbar";
import QuizActionBar from "../../_components/quiz-action-bar";
import QuizMultipleChoice, {
  type QuizChoiceOption,
} from "../../_components/quiz-multiple-choice";
import QuizProgressBar from "../../_components/quiz-progress-bar";
import QuizQuestionCard from "../../_components/quiz-question-card";

const SAMPLE_OPTIONS: QuizChoiceOption[] = [
  { key: "A", label: "sa" },
  { key: "B", label: "shi" },
  { key: "C", label: "su" },
  { key: "D", label: "so" },
];

export default function KatakanaQuizPage() {
  return (
    <div className="flex flex-1 flex-col">
      <Navbar
        quiz={{
          title: "Katakana Quiz • Classic Mode (46 characters)",
          correct: 12,
          answered: 13,
          elapsedTime: "01:45",
          exitHref: "/katakana",
        }}
      />
      <QuizProgressBar currentQuestion={14} totalQuestions={46} />

      <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-8 sm:px-6 sm:py-10">
        <p className="text-center text-xs font-medium text-stone-600 sm:text-sm">
          Group: S-row (サ・シ・ス・セ・ソ) • Multiple Choice
        </p>

        <div className="mt-5">
          <QuizQuestionCard
            prompt="What is the rōmaji for this kana?"
            character="シ"
          />
        </div>

        <div className="mt-5">
          <QuizMultipleChoice options={SAMPLE_OPTIONS} selectedKey="B" />
        </div>
      </section>

      <QuizActionBar streak={12} />
    </div>
  );
}
