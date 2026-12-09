"use client";

import { useMemo, useState } from "react";

import { cn } from "@/common/utils/cn";
import HeroMatchupsItem from "@/components/hero/matchups/HeroMatchupsItem";
import { SortedHeroMatchup } from "@/types/index";

type SortKey = "games_played" | "winrate" | "advantage";

interface THeroMatchupProps {
  calculatedHeroMatchupsWinrateWithAdvantage: SortedHeroMatchup[];
}

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: "games_played", label: "Games" },
  { key: "winrate", label: "Win %" },
  { key: "advantage", label: "Advantage" },
];

const HeroMatchups = ({ calculatedHeroMatchupsWinrateWithAdvantage }: THeroMatchupProps) => {
  const [sortBy, setSortBy] = useState<SortKey>("games_played");
  const [desc, setDesc] = useState(true);

  const sorted = useMemo(
    () =>
      [...calculatedHeroMatchupsWinrateWithAdvantage].sort((a, b) =>
        desc ? b[sortBy] - a[sortBy] : a[sortBy] - b[sortBy],
      ),
    [calculatedHeroMatchupsWinrateWithAdvantage, sortBy, desc],
  );

  const handleSorting = (key: SortKey) => {
    if (key === sortBy) setDesc((d) => !d);
    else {
      setSortBy(key);
      setDesc(true);
    }
  };

  return (
    <>
      <h3 className="mb-3 text-sm text-muted">
        <span className="font-medium text-fg">Matchups</span> · data from professional matches
      </h3>
      <article className="card overflow-x-auto">
        <header className="table-head flex min-w-[640px] items-center px-4 py-2.5">
          <div className="w-6/12">Hero</div>
          {COLUMNS.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => handleSorting(key)}
              aria-sort={sortBy === key ? (desc ? "descending" : "ascending") : undefined}
              className={cn(
                "w-2/12 text-center uppercase tracking-wider transition-colors hover:text-fg",
                sortBy === key && "text-fg",
              )}
            >
              {label}
              {sortBy === key && <span className="ml-1 text-brand">{desc ? "↓" : "↑"}</span>}
            </button>
          ))}
        </header>
        {sorted.map((matchup) => (
          <HeroMatchupsItem
            key={matchup.hero_id}
            id={matchup.hero_id}
            games={matchup.games_played}
            wins={matchup.wins}
          />
        ))}
      </article>
    </>
  );
};

export default HeroMatchups;
