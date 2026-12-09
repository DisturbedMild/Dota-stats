"use client";

import React from "react";
import { useParams } from "next/navigation";

import { useHeroStats } from "@/common/api";
import HeroDetailsNavbar from "@/components/hero/detail-nav/HeroDetailsTabList";
import HeroDetails from "@/components/hero/HeroDetails";
import HeroProfile from "@/components/hero/profile/HeroProfile";
import { HeroStats } from "@/types/hero/hero";

const getHero = (heroes: HeroStats[] | null, id: number) => {
  if (heroes === null) return null;

  return heroes.find((hero: HeroStats) => {
    const heroId = hero.id;

    if (heroId === id) return hero;
  });
};

const HeroPage = () => {
  const { heroId } = useParams<{ heroId: string }>();
  const { isLoading, data: heroStats, error } = useHeroStats();

  const currentHero = heroStats && getHero(heroStats, Number(heroId));
  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error occurred</p>;

  return (
    <section className="mx-auto w-10/12">
      {currentHero && (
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
