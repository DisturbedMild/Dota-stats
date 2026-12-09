"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

import { useHeroStats } from "@/common/api";
import HeroDetailsNavbar from "@/components/hero/detail-nav/HeroDetailsTabList";
import HeroDetails from "@/components/hero/HeroDetails";
import HeroProfile from "@/components/hero/profile/HeroProfile";
import EmptyState from "@/components/ui/feedback/EmptyState";
import ErrorState from "@/components/ui/feedback/ErrorState";
import { ChevronLeftIcon } from "@/components/ui/icons";
import { Skeleton, SkeletonTable } from "@/components/ui/loaders/Skeleton";
import { HeroStats } from "@/types/hero/hero";

const HeroPageSkeleton = () => (
  <div role="status" aria-label="Loading hero" className="space-y-8">
    <div className="card grid gap-6 p-8 lg:grid-cols-[240px_1fr_1.3fr]">
      <Skeleton className="aspect-[16/9] h-auto rounded-xl" />
      <div className="space-y-3">
        <Skeleton className="h-3 w-32" />
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="h-5 w-1/2" />
      </div>
      <div className="space-y-3">
        <Skeleton className="h-10" />
        <Skeleton className="h-14" />
      </div>
    </div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: 4 }, (_, i) => (
        <Skeleton key={i} className="h-44 rounded-xl" />
      ))}
    </div>
    <SkeletonTable rows={6} />
  </div>
);

const HeroPage = () => {
  const { heroId } = useParams<{ heroId: string }>();
  const { isLoading, data: heroStats, error, refetch } = useHeroStats();

  const currentHero = Array.isArray(heroStats)
    ? (heroStats as HeroStats[]).find((hero) => hero.id === Number(heroId))
    : undefined;

  return (
    <section>
      <Link href="/heroes" className="mb-4 inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-fg">
        <ChevronLeftIcon /> All heroes
      </Link>
      {isLoading ? (
        <HeroPageSkeleton />
      ) : error ? (
        <ErrorState onRetry={() => refetch()} />
      ) : !currentHero ? (
        <EmptyState title="Hero not found" message="This hero doesn't exist or isn't in the current patch." />
      ) : (
        <>
          <HeroProfile currentHero={currentHero} />
          <HeroDetails currentHero={currentHero} />
          <HeroDetailsNavbar currentHero={currentHero} />
        </>
      )}
    </section>
  );
};

export default HeroPage;
