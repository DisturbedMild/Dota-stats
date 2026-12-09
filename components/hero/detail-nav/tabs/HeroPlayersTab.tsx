"use client";

import ErrorState from "@/components/ui/feedback/ErrorState";
import { SkeletonTable } from "@/components/ui/loaders/Skeleton";

import { useHeroPlayers } from "@/common/api";
import { HeroDetailsTabList } from "@/components/hero/detail-nav/HeroDetailsTabList";
import HeroPlayers from "@/components/hero/players/HeroPlayers";

const HeroPlayersTab = ({ currentHero }: HeroDetailsTabList) => {
  const {
    isLoading,
    data: heroPlayers,
    error,
  } = useHeroPlayers(currentHero.id);

  if (isLoading)
    return <SkeletonTable rows={10} />;
  if (error) return <ErrorState />;

  return <HeroPlayers heroPlayers={heroPlayers} />;
};

export default HeroPlayersTab;
