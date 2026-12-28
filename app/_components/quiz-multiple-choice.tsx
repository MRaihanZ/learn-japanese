export interface QuizChoiceOption {
  key: string;
  label: string;
}

export interface QuizMultipleChoiceProps {
  options: QuizChoiceOption[];
  selectedKey?: string;
  onSelect?: (key: string) => void;
}

export default function QuizMultipleChoice({
  options,
  selectedKey,
  onSelect,
}: QuizMultipleChoiceProps) {
  return (
    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
      {options.map((option) => {
        const isSelected = option.key === selectedKey;

        return (
          <button
            key={option.key}
            type="button"
            aria-pressed={isSelected}
            onClick={onSelect ? () => onSelect(option.key) : undefined}
            className={`flex min-h-[4.75rem] cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4c7e] focus-visible:ring-offset-2 ${
              isSelected
                ? "border-[#2b4c7e] bg-[#f7f9fc] ring-1 ring-[#2b4c7e]"
                : "border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50/70"
            }`}
          >
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-semibold transition-colors ${
                isSelected
                  ? "bg-[#2b4c7e] text-white"
                  : "bg-stone-100 text-stone-600"
              }`}
            >
              {option.key}
            </span>

            <span className="flex-1 text-center text-2xl font-bold tracking-tight text-stone-900">
              {option.label}
            </span>

            <span className="flex h-7 w-7 shrink-0 items-center justify-center">
              {isSelected && (
                <span
                  aria-hidden="true"
                  className="flex h-4 w-4 items-center justify-center rounded-full bg-[#2b4c7e]/15"
                >
                  <span className="h-2 w-2 rounded-full bg-[#2b4c7e]" />
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
