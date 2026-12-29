import type {
  ChoiceKey,
  QuizAnswerFeedback,
  QuizChoiceOption,
} from "../_types/kana";

export type { QuizChoiceOption };

export interface QuizMultipleChoiceProps {
  options: QuizChoiceOption[];
  selectedKey?: ChoiceKey | null;
  feedback?: QuizAnswerFeedback | null;
  disabled?: boolean;
  onSelect?: (key: ChoiceKey) => void;
}

export default function QuizMultipleChoice({
  options,
  selectedKey,
  feedback,
  disabled = false,
  onSelect,
}: QuizMultipleChoiceProps) {
  return (
    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
      {options.map((option) => {
        const isSelected = option.key === selectedKey;
        const isCorrectReveal = feedback?.correctChoiceKey === option.key;
        const isWrongSelection =
          Boolean(feedback) &&
          !feedback?.isCorrect &&
          !feedback?.isSkipped &&
          feedback?.selectedChoiceKey === option.key;

        let cardStyle =
          "border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50/70";
        let badgeStyle = "bg-stone-100 text-stone-600";

        if (feedback) {
          if (isCorrectReveal) {
            cardStyle =
              "border-emerald-500 bg-emerald-50/90 ring-1 ring-emerald-500";
            badgeStyle = "bg-emerald-600 text-white";
          } else if (isWrongSelection) {
            cardStyle = "border-rose-500 bg-rose-50/90 ring-1 ring-rose-500";
            badgeStyle = "bg-rose-600 text-white";
          } else {
            cardStyle = "border-stone-200/70 bg-stone-50/60 opacity-60";
          }
        } else if (isSelected) {
          cardStyle = "border-[#2b4c7e] bg-[#f7f9fc] ring-1 ring-[#2b4c7e]";
          badgeStyle = "bg-[#2b4c7e] text-white";
        }

        return (
          <button
            key={option.key}
            type="button"
            disabled={disabled || Boolean(feedback)}
            aria-pressed={isSelected}
            onClick={onSelect ? () => onSelect(option.key) : undefined}
            className={`flex min-h-[4.75rem] items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4c7e] focus-visible:ring-offset-2 disabled:cursor-default ${
              disabled || feedback ? "" : "cursor-pointer"
            } ${cardStyle}`}
          >
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-semibold transition-colors ${badgeStyle}`}
            >
              {option.key}
            </span>

            <span className="flex-1 text-center text-2xl font-bold tracking-tight text-stone-900">
              {option.label}
            </span>

            <span className="flex h-7 w-7 shrink-0 items-center justify-center">
              {feedback && isCorrectReveal ? (
                <span
                  aria-label="Correct answer"
                  className="text-sm font-bold text-emerald-700"
                >
                  ✓
                </span>
              ) : feedback && isWrongSelection ? (
                <span
                  aria-label="Incorrect answer"
                  className="text-sm font-bold text-rose-700"
                >
                  ✕
                </span>
              ) : isSelected && !feedback ? (
                <span
                  aria-hidden="true"
                  className="flex h-4 w-4 items-center justify-center rounded-full bg-[#2b4c7e]/15"
                >
                  <span className="h-2 w-2 rounded-full bg-[#2b4c7e]" />
                </span>
              ) : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}
