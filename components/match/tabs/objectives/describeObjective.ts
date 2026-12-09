import { MatchObjective, MatchPlayer, TeamSide } from "../shared/types";
import { heroByUnitName } from "../shared/useMatchPlayers";

export interface ObjectiveEvent {
  time: number;
  side?: TeamSide;
  player?: MatchPlayer;
  title: string;
  detail?: string;
}

const LANES: Record<string, string> = { top: "top", mid: "mid", bot: "bottom" };

/** "npc_dota_badguys_tower2_mid" -> { owner: "dire", label: "T2 mid tower" } */
export const describeBuilding = (key: string): { owner?: TeamSide; label: string } => {
  const owner: TeamSide | undefined = key.includes("goodguys") ? "radiant" : key.includes("badguys") ? "dire" : undefined;
  const lane = Object.keys(LANES).find((name) => key.endsWith(`_${name}`));
  const laneLabel = lane ? ` ${LANES[lane]}` : "";
  const tower = key.match(/tower(\d)/);
  if (tower) return { owner, label: `T${tower[1]}${laneLabel} tower` };
  if (key.includes("melee_rax")) return { owner, label: `Melee barracks${laneLabel}` };
  if (key.includes("range_rax")) return { owner, label: `Ranged barracks${laneLabel}` };
  if (key.includes("fort")) return { owner, label: "Ancient" };
  return { owner, label: key.replace(/^npc_dota_(goodguys|badguys)_/, "").replace(/_/g, " ") };
};

const sideFromTeam = (team?: number): TeamSide | undefined => (team === 2 ? "radiant" : team === 3 ? "dire" : undefined);
const opposite = (side?: TeamSide): TeamSide | undefined => (side === "radiant" ? "dire" : side === "dire" ? "radiant" : undefined);

export const describeObjective = (objective: MatchObjective, players: MatchPlayer[]): ObjectiveEvent | null => {
  const bySlot =
    objective.slot !== undefined
      ? players[objective.slot]
      : objective.player_slot !== undefined
        ? players.find((p) => p.raw.player_slot === objective.player_slot)
        : undefined;
  const byUnit = objective.unit ? players.find((p) => p.hero && p.hero.name === heroByUnitName(objective.unit)?.name) : undefined;
  const player = bySlot ?? byUnit;
  const base = { time: objective.time, player, side: player?.side };

  switch (objective.type) {
    case "CHAT_MESSAGE_FIRSTBLOOD": {
      const victim = typeof objective.key === "number" ? players.find((p) => p.raw.player_slot === objective.key) ?? players[objective.key] : undefined;
      return { ...base, title: "First blood", detail: victim ? `on ${victim.heroName}` : undefined };
    }
    case "building_kill": {
      const building = describeBuilding(String(objective.key ?? ""));
      const destroyer = opposite(building.owner);
      const denied = player && building.owner && player.side === building.owner;
      return {
        time: objective.time,
        player,
        side: denied ? building.owner : destroyer,
        title: `${denied ? "Denied" : "Destroyed"} ${building.owner === "radiant" ? "Radiant" : "Dire"} ${building.label}`,
        detail: player ? undefined : "by creeps",
      };
    }
    case "CHAT_MESSAGE_ROSHAN_KILL":
      return { ...base, side: sideFromTeam(objective.team) ?? base.side, title: "Killed Roshan" };
    case "CHAT_MESSAGE_AEGIS":
      return { ...base, title: "Picked up the Aegis" };
    case "CHAT_MESSAGE_AEGIS_STOLEN":
      return { ...base, title: "Stole the Aegis" };
    case "CHAT_MESSAGE_DENIED_AEGIS":
      return { ...base, title: "Denied the Aegis" };
    case "CHAT_MESSAGE_COURIER_LOST": {
      const lost = sideFromTeam(objective.team);
      return { ...base, player: undefined, side: opposite(lost), title: `Killed the ${lost === "radiant" ? "Radiant" : "Dire"} courier` };
    }
    case "CHAT_MESSAGE_MINIBOSS_KILL":
      return { ...base, side: sideFromTeam(objective.team) ?? base.side, title: "Killed a Tormentor" };
    default:
      return null;
  }
};
