"use client";

import Link from "next/link";
import { useState } from "react";
import type { KanaGroupCardData, KanaGroupCategory } from "../_types/kana-group";
import GroupFilterButton from "./group-filter-button";
import GroupSelectionCard from "./group-selection-card";

type QuizModeOption = "classic" | "infinity";
type QuizDirectionOption = "kana-to-romaji" | "romaji-to-kana";
type InputStyleOption = "multiple-choice" | "typing";

interface CategoryFilter {
  label: string;
  categories: KanaGroupCategory[];
}

const CATEGORY_FILTERS: CategoryFilter[] = [
  { label: "Basic (Gojūon)", categories: ["gojuuon"] },
  { label: "Voiced (Dakuon)", categories: ["dakuon", "handakuon"] },
  { label: "Yōon (Combinations)", categories: ["youon"] },
  { label: "Archaic", categories: ["archaic"] },
];

const MODE_OPTIONS: { value: QuizModeOption; label: string }[] = [
  { value: "classic", label: "Classic (Fixed Pool)" },
  { value: "infinity", label: "Infinity (Endless Drill)" },
];

const DIRECTION_OPTIONS: { value: QuizDirectionOption; label: string }[] = [
  { value: "kana-to-romaji", label: "Kana → Rōmaji" },
  { value: "romaji-to-kana", label: "Rōmaji → Kana" },
];

const INPUT_STYLE_OPTIONS: { value: InputStyleOption; label: string }[] = [
  { value: "multiple-choice", label: "Multiple Choice" },
  { value: "typing", label: "Typing Input" },
];

const STANDARD_CARD_CLASS =
  "w-full sm:w-[calc(50%-0.4375rem)] xl:w-[calc(33.333%-0.5834rem)]";

export interface KanaQuizSetupProps {
  groups: KanaGroupCardData[];
  startLabel: string;
  startHref: string;
}

export default function KanaQuizSetup({
  groups,
  startLabel,
  startHref,
}: KanaQuizSetupProps) {
  const [selectedLabels, setSelectedLabels] = useState<string[]>(() =>
    groups.filter((group) => group.selected !== false).map((g) => g.label),
  );
  const [mode, setMode] = useState<QuizModeOption>("classic");
  const [direction, setDirection] =
    useState<QuizDirectionOption>("kana-to-romaji");
  const [inputStyle, setInputStyle] =
    useState<InputStyleOption>("multiple-choice");

  function handleToggle(label: string) {
    setSelectedLabels((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label],
    );
  }

  function handleSelectAll() {
    setSelectedLabels(groups.map((group) => group.label));
  }

  function handleDeselectAll() {
    setSelectedLabels([]);
  }

  function handleToggleCategory(categories: KanaGroupCategory[]) {
    const targetLabels = groups
      .filter((group) => categories.includes(group.group))
      .map((group) => group.label);

    setSelectedLabels((prev) => {
      const allSelected = targetLabels.every((label) => prev.includes(label));

      if (allSelected) {
        return prev.filter((label) => !targetLabels.includes(label));
      }

      const next = new Set(prev);
      for (const label of targetLabels) {
        next.add(label);
      }
      return Array.from(next);
    });
  }

  function isCategorySelected(categories: KanaGroupCategory[]) {
    const targetLabels = groups
      .filter((group) => categories.includes(group.group))
      .map((group) => group.label);

    return (
      targetLabels.length > 0 &&
      targetLabels.every((label) => selectedLabels.includes(label))
    );
  }

  const allSelected =
    groups.length > 0 && selectedLabels.length === groups.length;

  const selectedCount = groups
    .filter((group) => selectedLabels.includes(group.label))
    .reduce((sum, group) => sum + group.items.length, 0);

  const modeSummaryLabel = mode === "classic" ? "Classic" : "Infinity";
  const inputSummaryLabel =
    inputStyle === "multiple-choice" ? "Multiple Choice" : "Typing Input";
  const estimatedQuestions =
    mode === "infinity" ? "∞" : String(selectedCount);

  return (
    <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 lg:col-span-2">
        <h2 className="text-lg font-semibold tracking-tight text-stone-900">
          Select Character Groups
        </h2>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <GroupFilterButton active={allSelected} onClick={handleSelectAll}>
            Select All
          </GroupFilterButton>
          <GroupFilterButton
            active={selectedLabels.length === 0}
            onClick={handleDeselectAll}
          >
            Deselect All
          </GroupFilterButton>
          {CATEGORY_FILTERS.map((filter) => (
            <GroupFilterButton
              key={filter.label}
              active={isCategorySelected(filter.categories)}
              onClick={() => handleToggleCategory(filter.categories)}
            >
              {filter.label}
            </GroupFilterButton>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-3.5">
          {groups.map((group) => (
            <GroupSelectionCard
              key={group.label}
              {...group}
              selected={selectedLabels.includes(group.label)}
              className={STANDARD_CARD_CLASS}
              onToggle={() => handleToggle(group.label)}
            />
          ))}
        </div>
      </div>

      <aside className="flex flex-col gap-6 lg:col-span-1">
        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6">
          <h2 className="text-lg font-semibold tracking-tight text-stone-900">
            Quiz Configuration
          </h2>

          <div className="mt-5 flex flex-col gap-5">
            <div>
              <p className="text-xs font-medium text-stone-700">Quiz Mode</p>
              <div className="mt-2 flex rounded-full border border-stone-200 bg-stone-50 p-1">
                {MODE_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={mode === option.value}
                    onClick={() => setMode(option.value)}
                    className={`flex-1 cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                      mode === option.value
                        ? "bg-[#2b4c7e] text-white shadow-2xs"
                        : "text-stone-600 hover:text-stone-900"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-stone-700">
                Quiz Direction
              </p>
              <div className="mt-2 flex rounded-full border border-stone-200 bg-stone-50 p-1">
                {DIRECTION_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={direction === option.value}
                    onClick={() => setDirection(option.value)}
                    className={`flex-1 cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                      direction === option.value
                        ? "bg-[#2b4c7e] text-white shadow-2xs"
                        : "text-stone-600 hover:text-stone-900"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-stone-700">Input Style</p>
              <div className="mt-2 flex rounded-full border border-stone-200 bg-stone-50 p-1">
                {INPUT_STYLE_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={inputStyle === option.value}
                    onClick={() => setInputStyle(option.value)}
                    className={`flex-1 cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                      inputStyle === option.value
                        ? "bg-[#2b4c7e] text-white shadow-2xs"
                        : "text-stone-600 hover:text-stone-900"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6">
          <h2 className="text-lg font-semibold tracking-tight text-stone-900">
            Summary
          </h2>

          <dl className="mt-4 space-y-2.5 text-sm">
            <div className="flex items-center justify-between gap-2">
              <dt className="text-stone-500">Selected:</dt>
              <dd className="font-semibold text-stone-900">
                {selectedCount} Characters
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-stone-500">Estimated Questions:</dt>
              <dd className="font-semibold text-stone-900">
                {estimatedQuestions}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-stone-500">Mode:</dt>
              <dd className="font-semibold text-stone-900">
                {modeSummaryLabel} ({inputSummaryLabel})
              </dd>
            </div>
          </dl>

          {selectedCount > 0 ? (
            <Link
              href={startHref}
              className="mt-5 block w-full rounded-xl bg-[#2b4c7e] px-4 py-2.5 text-center text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#233e68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4c7e] focus-visible:ring-offset-2"
            >
              {startLabel}
            </Link>
          ) : (
            <button
              type="button"
              disabled
              className="mt-5 block w-full cursor-not-allowed rounded-xl bg-[#2b4c7e] px-4 py-2.5 text-center text-sm font-semibold text-white opacity-50"
            >
              {startLabel}
            </button>
          )}

          <Link
            href="/"
            className="mt-3 block text-center text-xs font-medium text-stone-500 transition-colors hover:text-stone-900"
          >
            ← Back to Script Selection
          </Link>
        </div>
      </aside>
    </div>
  );
}
