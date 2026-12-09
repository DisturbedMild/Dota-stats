"use client";

import ErrorState from "@/components/ui/feedback/ErrorState";
import { SkeletonTable } from "@/components/ui/loaders/Skeleton";

import { useHeroMatchups } from "@/common/api";
import { Matchup } from "@/common/types";
import { calculateWilsonScore } from "@/common/utils/calculateWilsonScore";
import { HeroDetailsTabList } from "@/components/hero/detail-nav/HeroDetailsTabList";
import HeroMatchups from "@/components/hero/matchups/HeroMatchups";

const HeroMatchupsTab = ({ currentHero }: HeroDetailsTabList) => {
  const {
    isLoading,
    data: heroMatchups,
    error,
  } = useHeroMatchups(currentHero.id);

  if (isLoading)
    return <SkeletonTable rows={10} />;
  if (error || !Array.isArray(heroMatchups)) return <ErrorState />;

  const calculatedHeroMatchupsWinrateWithAdvantage = heroMatchups.map(
    (heroMatchup: Matchup) => {
      return {
        winrate: Number(
          ((heroMatchup.wins * 100) / heroMatchup.games_played).toFixed(2),
        ),
        advantage: calculateWilsonScore(
          heroMatchup.wins,
          heroMatchup.games_played,
        ),
        ...heroMatchup,
      };
    },
  );

  return (
    <HeroMatchups
      calculatedHeroMatchupsWinrateWithAdvantage={
        calculatedHeroMatchupsWinrateWithAdvantage
      }
    />
  );
};

export default HeroMatchupsTab;
