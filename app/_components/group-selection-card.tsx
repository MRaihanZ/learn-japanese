import KanaCharTile from "./kana-char-tile";

export interface GroupSelectionItem {
  kana: string;
  romaji: string;
}

export interface GroupSelectionCardProps {
  label: string;
  badge: string;
  items: GroupSelectionItem[];
  selected?: boolean;
  hasMore?: boolean;
  className?: string;
}

export default function GroupSelectionCard({
  label,
  badge,
  items,
  selected = true,
  hasMore = false,
  className = "",
}: GroupSelectionCardProps) {
  return (
    <div
      className={`flex flex-col rounded-xl border p-3.5 transition-colors ${
        selected
          ? "border-stone-200 bg-white shadow-2xs"
          : "border-stone-200/80 bg-stone-50/40"
      } ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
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
    </div>
  );
}
