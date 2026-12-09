"use client";

import { useOpenDota } from "@/common/api/client";

type Id = number | string;

export const useItems = () => useOpenDota("constants/items");

export const useHeroes = () => useOpenDota("heroes");

export const useHeroStats = () => useOpenDota("heroStats");

export const useAbilities = () => useOpenDota("constants/abilities");

export const useAghsDesc = () => useOpenDota("constants/aghs_desc");

export const useHeroAbilities = () => useOpenDota("constants/hero_abilities");

export const useHeroMatchups = (heroId: Id) =>
  useOpenDota(`heroes/${heroId}/matchups`, Boolean(heroId));

export const useHeroPlayers = (heroId: Id) =>
  useOpenDota(`heroes/${heroId}/players`, Boolean(heroId));

export const useMatchesDuration = (heroId: Id) =>
  useOpenDota(`heroes/${heroId}/durations`, Boolean(heroId));

export const useHeroItemsPopularity = (heroId: Id) =>
  useOpenDota(`heroes/${heroId}/itemPopularity`, Boolean(heroId));

export const useHeroMatches = (heroId: Id) =>
  useOpenDota(`heroes/${heroId}/matches`, Boolean(heroId));

export const useHeroBenchmarks = (heroId: Id) =>
  useOpenDota(`benchmarks?hero_id=${heroId}`, Boolean(heroId));

export const usePlayersHeroRanking = (heroId: Id) =>
  useOpenDota(`rankings?hero_id=${heroId}`, Boolean(heroId));

export const usePublicMatches = () => useOpenDota("publicMatches?min_rank=80");

export const useTeams = () => useOpenDota("teams");

export const useTeamDescription = (teamId: Id) =>
  useOpenDota(`teams/${teamId}`, Boolean(teamId));

export const useTeamPlayers = (teamId: Id) =>
  useOpenDota(`teams/${teamId}/players`, Boolean(teamId));

export const useTeamHeroes = (teamId: Id) =>
  useOpenDota(`teams/${teamId}/heroes`, Boolean(teamId));

export const useTeamMatches = (teamId: Id) =>
  useOpenDota(`teams/${teamId}/matches`, Boolean(teamId));

export const useMatchRequest = (matchId: Id) =>
  useOpenDota(`matches/${matchId}`, Boolean(matchId));
