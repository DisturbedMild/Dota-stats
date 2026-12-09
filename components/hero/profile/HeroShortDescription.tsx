"use client";

import { useHeroMatchups } from "@/common/api";
import { cn } from "@/common/utils/cn";
import { Skeleton } from "@/components/ui/loaders/Skeleton";
import { HeroStats, Matchup } from "@/types/index";

type HeroShortDescriptionProps = {
  currentHero: HeroStats | undefined;
};

const HeroShortDescription = ({ currentHero }: HeroShortDescriptionProps) => {
  const {
    isLoading,
    data: heroMatchupsData,
    error,
  } = useHeroMatchups(currentHero!.id);

  const heroOverallWinrate = (games: Matchup[] | null): number => {
    if (games === null) {
      return 0;
    }
    const gamesPlayed = games?.reduce(
      (acc: { games: number; wins: number }, curr: Matchup) => {
        acc.games += curr.games_played;
        acc.wins += curr.wins;
        return acc;
      },
      { games: 0, wins: 0 },
    );

    return Number(((gamesPlayed?.wins / gamesPlayed?.games) * 100).toFixed(2));
  };

  const winrate = heroOverallWinrate(heroMatchupsData);

  const attrLabel: Record<string, string> = {
    str: "Strength",
    agi: "Agility",
    int: "Intelligence",
    all: "Universal",
  };

  return (
    <div className="min-w-0">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
        {attrLabel[currentHero?.primary_attr ?? ""] ?? "Hero"} · {currentHero?.attack_type}
      </p>
      <h1 className="mt-1 font-display text-4xl font-bold leading-none sm:text-5xl">
        {currentHero?.localized_name}
      </h1>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {currentHero?.roles.map((role) => (
          <span key={role} className="chip">
            {role}
          </span>
        ))}
      </div>
      <div className="mt-5 inline-flex flex-col rounded-lg border border-line/70 bg-base/50 px-4 py-2">
        <span className="text-xxs font-semibold uppercase tracking-wider text-subtle">
          Win rate (all matchups)
        </span>
        {isLoading ? (
          <Skeleton className="mt-1 h-7 w-20" />
        ) : error || !winrate ? (
          <span className="font-display text-2xl font-bold text-subtle">—</span>
        ) : (
          <span
            className={cn(
              "font-display text-2xl font-bold tabular-nums",
              winrate < 50 ? "text-loss" : "text-win",
            )}
          >
            {winrate}%
          </span>
        )}
      </div>
    </div>
  );
};

export default HeroShortDescription;
