"use client";

import { useState } from "react";
import type { KanaGroupCardData } from "../_types/kana-group";
import GroupSelectionCard from "./group-selection-card";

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

  return (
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
  );
}
