import { formatNumber } from "../shared/format";
import NotParsedNotice from "../shared/NotParsedNotice";
import TeamStatTable, { StatColumn } from "../shared/TeamStatTable";
import { useMatchPlayers } from "../shared/useMatchPlayers";

import GoldSourcesChart from "./GoldSourcesChart";

const columns: StatColumn[] = [
  { key: "nw", label: "Net worth", render: (p) => <span className="text-amber-400">{formatNumber(p.raw.net_worth)}</span> },
  { key: "gpm", label: "GPM", render: (p) => formatNumber(p.raw.gold_per_min) },
  { key: "xpm", label: "XPM", render: (p) => formatNumber(p.raw.xp_per_min) },
  { key: "lh", label: "LH", description: "Last hits", render: (p) => formatNumber(p.raw.last_hits) },
  { key: "dn", label: "DN", description: "Denies", render: (p) => formatNumber(p.raw.denies) },
  { key: "neutrals", label: "Neutrals", description: "Neutral creeps killed", render: (p) => formatNumber(p.raw.neutral_kills) },
  { key: "ancients", label: "Ancients", description: "Ancient creeps killed", render: (p) => formatNumber(p.raw.ancient_kills) },
  { key: "stacks", label: "Stacks", description: "Camps stacked", render: (p) => formatNumber(p.raw.camps_stacked) },
  { key: "runes", label: "Runes", description: "Runes picked up", render: (p) => formatNumber(p.raw.rune_pickups) },
  { key: "towers", label: "Towers", description: "Towers destroyed", render: (p) => formatNumber(p.raw.tower_kills) },
  { key: "roshan", label: "Roshan", description: "Roshan kills", render: (p) => formatNumber(p.raw.roshan_kills) },
  { key: "spent", label: "Gold spent", render: (p) => formatNumber(p.raw.gold_spent) },
];

const MatchFarmTab = () => {
  const { players, radiant, dire, radiantName, direName, isParsed, match } = useMatchPlayers();

  return (
    <div>
      <TeamStatTable side="radiant" teamName={radiantName} players={radiant} columns={columns} suffix="Farm" />
      <TeamStatTable side="dire" teamName={direName} players={dire} columns={columns} suffix="Farm" />
      {isParsed ? (
        <GoldSourcesChart players={[...players].sort((a, b) => (a.side === b.side ? a.slot - b.slot : a.side === "radiant" ? -1 : 1))} />
      ) : (
        <NotParsedNotice matchId={match.match_id} what="the gold sources breakdown" />
      )}
    </div>
  );
};

export default MatchFarmTab;
