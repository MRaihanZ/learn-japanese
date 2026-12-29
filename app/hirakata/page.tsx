import Link from "next/link";

export default function HirakataPage() {
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
      <div className="w-full rounded-2xl border border-stone-200 bg-white px-6 py-12 shadow-xs sm:px-10">
        <span className="inline-flex items-center rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600">
          Coming Soon
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          Hiragana &amp; Katakana
        </h1>
        <p className="mt-2 text-sm text-stone-500 sm:text-base">
          ひらがな &amp; カタカナ
        </p>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-stone-600">
          Combined Hiragana and Katakana practice is planned next. In the
          meantime, you can practice each script individually.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/hiragana"
            className="rounded-xl bg-[#2b4c7e] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#233e68]"
          >
            Practice Hiragana
          </Link>
          <Link
            href="/katakana"
            className="rounded-xl border border-stone-200 bg-white px-5 py-2.5 text-sm font-medium text-stone-700 shadow-2xs transition-colors hover:bg-stone-50 hover:text-stone-900"
          >
            Practice Katakana
          </Link>
          <Link
            href="/"
            className="w-full pt-2 text-xs font-medium text-stone-500 transition-colors hover:text-stone-900"
          >
            ← Back to Script Selection
          </Link>
        </div>
      </div>
    </section>
  );
}
