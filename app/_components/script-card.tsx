import type { ReactNode } from "react";

export interface ScriptCardProps {
  title: string;
  subtitle: string;
  glyph: ReactNode;
  description: string;
  sample: string;
}

export default function ScriptCard({
  title,
  subtitle,
  glyph,
  description,
  sample,
}: ScriptCardProps) {
  return (
    <article className="flex h-full flex-col items-center rounded-2xl border border-stone-200/90 bg-white px-6 py-8 text-center shadow-sm transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-[#2b4c7e]/40 group-hover:shadow-md">
      <h2 className="text-xl font-bold tracking-tight text-stone-900">
        {title}
      </h2>
      <p className="mt-1 text-sm text-stone-500">{subtitle}</p>

      <div
        aria-hidden="true"
        className="my-8 flex h-32 items-center justify-center text-[#2b4c7e]"
      >
        {glyph}
      </div>

      <p className="mt-auto text-xs leading-relaxed text-stone-600 sm:text-sm">
        {description}
      </p>

      <span className="mt-5 inline-block rounded-lg bg-stone-100 px-3 py-1.5 text-xs tracking-widest text-stone-700 sm:text-sm">
        {sample}
      </span>
    </article>
  );
}
