"use client";

import ErrorState from "@/components/ui/feedback/ErrorState";
import { SkeletonTable } from "@/components/ui/loaders/Skeleton";

import { useMatchesDuration } from "@/common/api";
import { HeroDetailsTabList } from "@/components/hero/detail-nav/HeroDetailsTabList";
import MatchesDuration from "@/components/hero/match-duration/MatchesDuration";

const HeroMatchesDurationTab = ({ currentHero }: HeroDetailsTabList) => {
  const {
    isLoading,
    data: heroMatchesDuration,
    error,
  } = useMatchesDuration(currentHero.id);

  if (isLoading)
    return <SkeletonTable rows={10} />;
  if (error) return <ErrorState />;

  return <MatchesDuration heroMatchesDuration={heroMatchesDuration} />;
};

export default HeroMatchesDurationTab;
