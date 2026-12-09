"use client";

import {useMemo} from "react";
import Image from "next/image";

import {useAbilities, useHeroAbilities} from "@/common/api";
import { heroImageUrl, steamLoader } from "@/common/utils/images";
import Abilities from "@/components/hero/abilities/Abilities";
import Attributes from "@/components/hero/abilities/Attributes";
import HeroProfilePortrait from "@/components/hero/profile/HeroProfilePortrait";
import HeroShortDescription from "@/components/hero/profile/HeroShortDescription";
import { Skeleton } from "@/components/ui/loaders/Skeleton";
import {Ability, HeroStats, ShortAbilitiesDesc, Talent} from "@/types/index";

interface HeroProfileProps {
  currentHero: HeroStats;
}

const findHeroByKey = (data: Record<string, Ability>, keyName: string) => {
  let res;
  for (const key in data) {
    if (key === keyName) res = data[key];
  }
  return res;
};

interface Talents {
  name: string;
  level: string;
}

const updateHeroTalentsArray = (talents: Talents[], data: Ability[]) => {
  const newTalentsArray: Talent[] = [];

  talents.forEach(({name, level}: { name: string; level: string }) => {
    // @ts-expect-error: Unreachable code error
    const talentDesc: string = data[name].dname;
    const newTalent = {
      desc: talentDesc,
      level: Number(level),
    };
    newTalentsArray.push(newTalent);
  });

  return newTalentsArray;
};

const updateHeroAbilities = (abilities: string[], data: Record<string, Ability>): Ability[] => {
  const newAbilitiesArray: Ability[] = [];
  abilities.forEach((ability) => {
    const newAbility = findHeroByKey(data, ability) as Ability | undefined;
    if (newAbility) newAbilitiesArray.push(newAbility);
  });

  return newAbilitiesArray.filter((ability) => ability.dname !== "");
};

const HeroProfile = ({currentHero}: HeroProfileProps) => {
  const {isLoading: isHeroAbilitiesLoading, data: heroAbilitiesData} =
    useHeroAbilities();
  const {data: abilitiesData} = useAbilities();

  const currentHeroTalents = useMemo<Talent[]>(() => {
    if (!heroAbilitiesData || !abilitiesData) return [];
    const talents = findHeroByKey(heroAbilitiesData, currentHero.name)?.talents;
    return talents ? updateHeroTalentsArray(talents, abilitiesData) : [];
  }, [heroAbilitiesData, abilitiesData, currentHero.name]);

  const currentHeroAbilities = useMemo<Ability[]>(() => {
    if (!heroAbilitiesData || !abilitiesData) return [];
    const hero = findHeroByKey(heroAbilitiesData, currentHero.name) as
      | ShortAbilitiesDesc
      | undefined;
    return hero ? updateHeroAbilities(hero.abilities, abilitiesData) : [];
  }, [heroAbilitiesData, abilitiesData, currentHero.name]);

  const heroName = currentHero.name as string;

  return (
    <div className="card relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <Image
          className="h-full w-full scale-125 object-cover opacity-30 blur-2xl"
          src={heroImageUrl(heroName)}
          loader={steamLoader}
          alt=""
          width={256}
          height={144}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-base/80 via-base/50 to-base/80" />
      </div>
      <div className="relative z-10 grid gap-6 p-5 sm:p-8 lg:grid-cols-[minmax(0,240px)_minmax(0,1fr)_minmax(0,1.3fr)] lg:items-start">
        <div className="max-w-xs">
          <HeroProfilePortrait hero={heroName} name={currentHero.localized_name} />
        </div>
        <HeroShortDescription currentHero={currentHero} />
        <div className="flex flex-col gap-4">
          <Attributes currentHero={currentHero} />
          {isHeroAbilitiesLoading ? (
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: 6 }, (_, i) => (
                <Skeleton key={i} className="h-14 w-14" />
              ))}
            </div>
          ) : (
            currentHeroAbilities.length > 0 && (
              <Abilities
                talents={currentHeroTalents}
                currentHeroAbilitiesInfo={currentHeroAbilities}
              />
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default HeroProfile;
