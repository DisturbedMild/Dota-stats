"use client";

import { usePlayersHeroRanking } from "@/common/api";
import { HeroDetailsTabList } from "@/components/hero/detail-nav/HeroDetailsTabList";
import HeroRanking from "@/components/hero/ranking/HeroRanking";
import ErrorState from "@/components/ui/feedback/ErrorState";
import { SkeletonTable } from "@/components/ui/loaders/Skeleton";

const HeroRankingTab = ({ currentHero }: HeroDetailsTabList) => {
  const {
    isLoading,
    data: playersHeroRanking,
    error,
  } = usePlayersHeroRanking(currentHero.id);

  if (isLoading)
    return <SkeletonTable rows={10} />;
  if (error) return <ErrorState />;

  return <HeroRanking rankings={playersHeroRanking.rankings} />;
};

export default HeroRankingTab;
