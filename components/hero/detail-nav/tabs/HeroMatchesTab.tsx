"use client";

import ErrorState from "@/components/ui/feedback/ErrorState";
import { SkeletonTable } from "@/components/ui/loaders/Skeleton";

import { useHeroMatches } from "@/common/api";
import { HeroDetailsTabList } from "@/components/hero/detail-nav/HeroDetailsTabList";
import HeroMatches from "@/components/hero/matches/HeroMatches";

const HeroMatchesTab = ({ currentHero }: HeroDetailsTabList) => {
  const {
    isLoading,
    data: heroMatches,
    error,
  } = useHeroMatches(currentHero.id);

  if (isLoading)
    return <SkeletonTable rows={10} />;
  if (error) return <ErrorState />;

  return <HeroMatches matches={heroMatches} />;
};

export default HeroMatchesTab;
