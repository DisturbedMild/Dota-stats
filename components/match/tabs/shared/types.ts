import { FullMatchInfo, FullMatchInfoPlayer, Hero } from "@/types/index";

export type TeamSide = "radiant" | "dire";

/**
 * Fields of a parsed OpenDota match player that the shared types describe loosely
 * or not at all. Every field is optional: unparsed matches return null for most.
 */
export interface ParsedPlayerFields {
  gold_t?: number[] | null;
  xp_t?: number[] | null;
  lh_t?: number[] | null;
  dn_t?: number[] | null;
  purchase_log?: { time: number; key: string; charges?: number }[] | null;
  gold_reasons?: Record<string, number> | null;
  killed?: Record<string, number> | null;
  killed_by?: Record<string, number> | null;
  damage_inflictor?: Record<string, number> | null;
  damage_taken?: Record<string, number> | null;
  multi_kills?: Record<string, number> | null;
  kill_streaks?: Record<string, number> | null;
  lane?: number | null;
  lane_role?: number | null;
  is_roaming?: boolean | null;
  lane_efficiency?: number | null;
  lane_kills?: number | null;
  stuns?: number | null;
  teamfight_participation?: number | null;
  actions_per_min?: number | null;
  buyback_count?: number | null;
  obs_placed?: number | null;
  sen_placed?: number | null;
  observer_kills?: number | null;
  sentry_kills?: number | null;
  purchase_ward_observer?: number | null;
  purchase_ward_sentry?: number | null;
  camps_stacked?: number | null;
  creeps_stacked?: number | null;
  neutral_kills?: number | null;
  ancient_kills?: number | null;
  tower_kills?: number | null;
  courier_kills?: number | null;
  roshan_kills?: number | null;
  rune_pickups?: number | null;
  total_gold?: number | null;
  gold_spent?: number | null;
  benchmarks?: Record<string, { raw?: number | null; pct?: number | null }> | null;
}

export type MatchPlayerData = Omit<FullMatchInfoPlayer, keyof ParsedPlayerFields> & ParsedPlayerFields;

export interface MatchPlayer {
  raw: MatchPlayerData;
  /** Index of the player in `players`; objectives and chat refer to it as `slot`. */
  slot: number;
  side: TeamSide;
  hero?: Hero;
  heroName: string;
  playerName: string;
}

export interface MatchObjective {
  time: number;
  type: string;
  key?: string | number;
  unit?: string;
  slot?: number;
  player_slot?: number;
  team?: number;
  value?: number;
}

export interface MatchChatMessage {
  time: number;
  type: string;
  key: string;
  slot?: number;
  player_slot?: number;
}

export interface DraftTiming {
  order: number;
  pick: boolean;
  active_team: number;
  hero_id: number;
  extra_time: number;
  total_time_taken: number;
}

/** Parsed match fields that FullMatchInfo leaves untyped or types as non-null. */
export type ParsedMatch = Omit<
  FullMatchInfo,
  "radiant_gold_adv" | "radiant_xp_adv" | "objectives" | "chat" | "draft_timings" | "picks_bans"
> & {
  radiant_gold_adv?: number[] | null;
  radiant_xp_adv?: number[] | null;
  objectives?: MatchObjective[] | null;
  chat?: MatchChatMessage[] | null;
  draft_timings?: DraftTiming[] | null;
  picks_bans?: FullMatchInfo["picks_bans"] | null;
};
