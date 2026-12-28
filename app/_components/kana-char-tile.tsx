export interface KanaCharTileProps {
  kana: string;
  romaji: string;
  muted?: boolean;
}

export default function KanaCharTile({
  kana,
  romaji,
  muted = false,
}: KanaCharTileProps) {
  return (
    <div
      className={`flex min-w-[2.5rem] flex-col items-center justify-center rounded-lg border px-2 py-1.5 text-center transition-colors ${
        muted
          ? "border-stone-200/70 bg-stone-50/70 text-stone-400"
          : "border-stone-200/90 bg-stone-50 text-stone-900"
      }`}
    >
      <span className="text-lg font-medium leading-tight">{kana}</span>
      <span
        className={`mt-0.5 text-[11px] leading-none ${
          muted ? "text-stone-400" : "text-stone-500"
        }`}
      >
        {romaji}
      </span>
    </div>
  );
}
