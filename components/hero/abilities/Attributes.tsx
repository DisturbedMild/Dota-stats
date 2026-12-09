"use client";

import { cn } from "@/common/utils/cn";
import { HeroStats } from "@/types/index";

type AttributesProps = {
  currentHero: HeroStats;
};

const Attributes = ({ currentHero }: AttributesProps) => {
  const attrs = [
    { key: "str", label: "Strength", color: "bg-attr-str", base: currentHero.base_str, gain: currentHero.str_gain },
    { key: "agi", label: "Agility", color: "bg-attr-agi", base: currentHero.base_agi, gain: currentHero.agi_gain },
    { key: "int", label: "Intelligence", color: "bg-attr-int", base: currentHero.base_int, gain: currentHero.int_gain },
  ];

  return (
    <div className="grid grid-cols-3 gap-2">
      {attrs.map(({ key, label, color, base, gain }) => {
        const primary = currentHero.primary_attr === key || currentHero.primary_attr === "all";
        return (
          <div
            key={key}
            title={label}
            className={cn(
              "flex items-center gap-2 rounded-lg border bg-base/50 px-3 py-2",
              primary ? "border-gold/50" : "border-line/70",
            )}
          >
            <span className={cn("h-3 w-3 shrink-0 rounded-full", color)} />
            <span className="text-sm font-semibold tabular-nums text-fg">{base}</span>
            <span className="text-xs tabular-nums text-muted">+{gain}</span>
          </div>
        );
      })}
    </div>
  );
};

export default Attributes;
