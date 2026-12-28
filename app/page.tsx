import Link from "next/link";
import ScriptCard from "./_components/script-card";

const QUIZ_SCRIPTS = [
  {
    href: "/hiragana",
    title: "Hiragana",
    subtitle: "ひらがな",
    glyph: <span className="text-8xl font-medium leading-none">あ</span>,
    description:
      "46 primary characters · For native Japanese words and grammar",
    sample: "あ い う え お ...",
  },
  {
    href: "/katakana",
    title: "Katakana",
    subtitle: "カタカナ",
    glyph: <span className="text-8xl font-medium leading-none">ア</span>,
    description: "46 primary characters · For foreign loanwords and emphasis",
    sample: "ア イ ウ エ オ ...",
  },
  {
    href: "/hirakata",
    title: "Hiragana & Katakana",
    subtitle: "ひらがな & カタカナ",
    glyph: (
      <span className="relative flex h-28 w-28 items-center justify-center">
        <span className="absolute left-2 top-0 text-7xl font-medium leading-none">
          あ
        </span>
        <span className="absolute bottom-0 right-2 text-7xl font-medium leading-none">
          ア
        </span>
      </span>
    ),
    description: "92+ characters · Comprehensive mixed script practice",
    sample: "あ ア い イ ...",
  },
];

export default function Home() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          Choose Your Quiz
        </h1>
        <p className="mt-3 text-sm text-stone-600 sm:text-base">
          Select Hiragana, Katakana, or practice both to start your kana quiz
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {QUIZ_SCRIPTS.map((script) => (
          <Link
            key={script.href}
            href={script.href}
            className="group block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4c7e] focus-visible:ring-offset-2"
          >
            <ScriptCard
              title={script.title}
              subtitle={script.subtitle}
              glyph={script.glyph}
              description={script.description}
              sample={script.sample}
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
