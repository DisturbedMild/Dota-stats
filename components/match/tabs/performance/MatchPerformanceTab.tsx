import { formatDecimal, formatNumber, formatPercent } from "../shared/format";
import TeamStatTable, { StatColumn } from "../shared/TeamStatTable";
import { MatchPlayer } from "../shared/types";
import { useMatchPlayers } from "../shared/useMatchPlayers";

const highestKey = (record: Record<string, number> | null | undefined): number | undefined => {
  if (!record) return undefined;
  const keys = Object.keys(record)
    .map(Number)
    .filter((key) => !Number.isNaN(key) && record[key] > 0);
  return keys.length ? Math.max(...keys) : undefined;
};

const MULTI_KILL_NAMES: Record<number, string> = {
  2: "Double",
  3: "Triple",
  4: "Ultra",
  5: "Rampage",
};

const MatchPerformanceTab = () => {
  const { radiant, dire, radiantName, direName, match } = useMatchPlayers();

  const teamKills = (player: MatchPlayer) => (player.side === "radiant" ? match.radiant_score : match.dire_score);

  const columns: StatColumn[] = [
    {
      key: "kda",
      label: "KDA",
      description: "(Kills + Assists) / max(1, Deaths)",
      render: (p) => formatDecimal((p.raw.kills + p.raw.assists) / Math.max(1, p.raw.deaths)),
    },
    {
      key: "kp",
      label: "KP",
      description: "Kill participation: share of the team's kills this player killed or assisted",
      render: (p) => {
        const kills = teamKills(p);
        return kills ? formatPercent((p.raw.kills + p.raw.assists) / kills) : "-";
      },
    },
    {
      key: "tf",
      label: "Teamfights",
      description: "Teamfight participation",
      render: (p) => formatPercent(p.raw.teamfight_participation),
    },
    {
      key: "multi",
      label: "Best multi-kill",
      render: (p) => {
        const best = highestKey(p.raw.multi_kills);
        return best ? (MULTI_KILL_NAMES[best] ?? `${best}x`) : "-";
      },
    },
    {
      key: "streak",
      label: "Best streak",
      description: "Longest kill streak",
      render: (p) => highestKey(p.raw.kill_streaks) ?? "-",
    },
    {
      key: "stuns",
      label: "Stuns",
      description: "Seconds of stun dealt to enemy heroes",
      render: (p) => formatDecimal(p.raw.stuns),
    },
    {
      key: "dmg_taken",
      label: "Dmg taken",
      description: "Damage taken from enemy heroes",
      render: (p) => {
        const taken = p.raw.damage_taken;
        if (!taken) return "-";
        const fromHeroes = Object.entries(taken)
          .filter(([source]) => source.startsWith("npc_dota_hero_"))
          .reduce((sum, [, value]) => sum + value, 0);
        return formatNumber(fromHeroes);
      },
    },
    {
      key: "apm",
      label: "APM",
      description: "Actions per minute",
      render: (p) => formatNumber(p.raw.actions_per_min),
    },
    {
      key: "buybacks",
      label: "Buybacks",
      render: (p) => p.raw.buyback_count ?? "-",
    },
  ];

  return (
    <div>
      <TeamStatTable side="radiant" teamName={radiantName} players={radiant} columns={columns} suffix="Performance" />
      <TeamStatTable side="dire" teamName={direName} players={dire} columns={columns} suffix="Performance" />
    </div>
  );
};

export default MatchPerformanceTab;
