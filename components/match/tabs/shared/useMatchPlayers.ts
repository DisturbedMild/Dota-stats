import { useMemo } from "react";
import heroesData from "dotaconstants/build/heroes.json";

import { useMatch } from "@/common/context/match-context";
import { Hero } from "@/types/index";

import { MatchPlayer, MatchPlayerData, ParsedMatch } from "./types";

const heroes = heroesData as unknown as Record<string, Hero>;

export const heroById = (heroId: number | null | undefined): Hero | undefined =>
  heroId === null || heroId === undefined ? undefined : heroes[String(heroId)];

const heroesByName: Record<string, Hero> = Object.values(heroes).reduce(
  (acc, hero) => {
    if (hero.name) acc[hero.name] = hero;
    return acc;
  },
  {} as Record<string, Hero>,
);

/** Looks up a hero by its unit name, e.g. "npc_dota_hero_axe". */
export const heroByUnitName = (unit: string | null | undefined): Hero | undefined =>
  unit ? heroesByName[unit] : undefined;

export const useParsedMatch = (): ParsedMatch => useMatch() as unknown as ParsedMatch;

export const useMatchPlayers = () => {
  const match = useParsedMatch();

  return useMemo(() => {
    const players: MatchPlayer[] = ((match.players ?? []) as unknown as MatchPlayerData[]).map((raw, slot) => {
      const hero = heroById(raw.hero_id);
      return {
        raw,
        slot,
        side: raw.isRadiant ?? raw.player_slot < 128 ? "radiant" : "dire",
        hero,
        heroName: hero?.localized_name ?? "Unknown hero",
        playerName: raw.personaname || raw.name || "Anonymous",
      };
    });

    const radiant = players.filter((p) => p.side === "radiant");
    const dire = players.filter((p) => p.side === "dire");
    const radiantName = (match.radiant_team?.name || match.radiant_name || "Radiant").toString();
    const direName = (match.dire_team?.name || match.dire_name || "Dire").toString();

    return {
      match,
      players,
      radiant,
      dire,
      radiantName,
      direName,
      isParsed: Boolean(match.od_data?.has_parsed),
    };
  }, [match]);
};
