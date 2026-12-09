"use client";

import ErrorState from "@/components/ui/feedback/ErrorState";
import { Skeleton } from "@/components/ui/loaders/Skeleton";

import { useHeroItemsPopularity } from "@/common/api";
import { HeroDetailsTabList } from "@/components/hero/detail-nav/HeroDetailsTabList";
import HeroItems from "@/components/hero/items/HeroItems";

const HeroItemsPopularityTab = ({ currentHero }: HeroDetailsTabList) => {
  const {
    isLoading,
    data: heroItemsPopularity,
    error,
  } = useHeroItemsPopularity(currentHero.id);

  if (isLoading)
    return (
      <div role="status" aria-label="Loading items" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="h-64 rounded-xl" />
        ))}
      </div>
    );

  if (error) return <ErrorState />;

  return <HeroItems heroItemsPopularity={heroItemsPopularity} />;
};

export default HeroItemsPopularityTab;
