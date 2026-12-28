"use client";

import { useState } from "react";
import type { KanaGroupCardData, KanaGroupCategory } from "../_types/kana-group";
import GroupFilterButton from "./group-filter-button";
import GroupSelectionCard from "./group-selection-card";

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

export interface KanaGroupSelectorProps {
  groups: KanaGroupCardData[];
  cardClassName?: string;
}

export default function KanaGroupSelector({
  groups,
  cardClassName = "",
}: KanaGroupSelectorProps) {
  const [selectedLabels, setSelectedLabels] = useState<string[]>(() =>
    groups.filter((group) => group.selected !== false).map((g) => g.label),
  );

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

  return (
    <>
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
            className={cardClassName}
            onToggle={() => handleToggle(group.label)}
          />
        ))}
      </div>
    </>
  );
}
