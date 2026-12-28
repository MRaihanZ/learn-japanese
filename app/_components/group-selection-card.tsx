import type { KanaGroupCardData } from "../_types/kana-group";
import KanaCharTile from "./kana-char-tile";

export interface GroupSelectionCardProps extends KanaGroupCardData {
  className?: string;
  onToggle?: () => void;
}

export default function GroupSelectionCard({
  label,
  badge,
  items,
  selected = true,
  hasMore = false,
  className = "",
  onToggle,
}: GroupSelectionCardProps) {
  return (
    <label
      className={`flex cursor-pointer flex-col rounded-xl border p-3.5 transition-colors select-none has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#2b4c7e] has-[:focus-visible]:ring-offset-2 ${
        selected
          ? "border-stone-200 bg-white shadow-2xs hover:border-[#2b4c7e]/40"
          : "border-stone-200/80 bg-stone-50/40 hover:border-stone-300"
      } ${className}`}
    >
      <input
        type="checkbox"
        checked={selected}
        onChange={onToggle}
        readOnly={!onToggle}
        className="sr-only"
      />

      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
              selected
                ? "border-[#2b4c7e] bg-[#2b4c7e] text-white"
                : "border-stone-300 bg-white"
            }`}
          >
            {selected && (
              <svg
                className="h-2.5 w-2.5"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2.5 6.2L5 8.5L9.5 3.5" />
              </svg>
            )}
          </span>
          <span className="truncate text-xs font-semibold text-stone-900">
            {label}
          </span>
        </div>

        <span
          className={`shrink-0 rounded-md px-1.5 py-0.5 text-[11px] font-medium leading-none ${
            selected
              ? "bg-emerald-50 text-emerald-700"
              : "bg-stone-100 text-stone-500"
          }`}
        >
          {badge}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {items.map((item) => (
          <KanaCharTile
            key={`${item.kana}-${item.romaji}`}
            kana={item.kana}
            romaji={item.romaji}
            muted={!selected}
          />
        ))}
        {hasMore && (
          <span className="px-1 text-sm font-medium text-stone-400">...</span>
        )}
      </div>
    </label>
  );
}
