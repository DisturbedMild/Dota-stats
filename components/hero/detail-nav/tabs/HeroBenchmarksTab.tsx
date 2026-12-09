"use client";

import ErrorState from "@/components/ui/feedback/ErrorState";
import { SkeletonTable } from "@/components/ui/loaders/Skeleton";

import { useHeroBenchmarks } from "@/common/api";
import HeroBenchmarksList from "@/components/hero/benchmark/HeroBenchmarksList";
import { HeroDetailsTabList } from "@/components/hero/detail-nav/HeroDetailsTabList";

const HeroBenchmarkTab = ({ currentHero }: HeroDetailsTabList) => {
  const {
    isLoading,
    data: heroBenchmarks,
    error,
  } = useHeroBenchmarks(currentHero.id);

  if (isLoading)
    return <SkeletonTable rows={10} />;
  if (error) return <ErrorState />;

  return <HeroBenchmarksList result={heroBenchmarks.result} />;
};

export default HeroBenchmarkTab;
